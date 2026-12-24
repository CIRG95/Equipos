// modulos/gastos/exportar.js — salidas de una rendición: Excel (SheetJS) y PDF con las boletas como anexo (jsPDF).
// Ambas librerías ya están en vendor/ y en el caché del service worker (funcionan sin conexión).

import { cargarScript, fechaLegible, descargar } from '../../compartido/util.js';
import { clp as clpTexto, porCategoria, ESTADOS } from './modelo.js';
import { datosBoleta } from './datos.js';

// En el PDF el signo menos tipográfico no existe en la fuente estándar: se usa el guion.
const clp = n => clpTexto(n).replace('−', '-');
const limpiar = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w.\-]+/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '');
export const nombreArchivo = (d, ext) => `Rendicion_${d.numero}_${limpiar(d.persona)}_${limpiar(d.proyecto)}.${ext}`;

/** Fecha aaaa-mm-dd → número de serie de Excel (para que se ordene y filtre como fecha). */
function serieExcel(iso) {
  if (!iso) return '';
  const [a, m, d] = iso.split('-').map(Number);
  return (Date.UTC(a, m - 1, d) - Date.UTC(1899, 11, 30)) / 86400000;
}

/**
 * d: { numero, persona, proyecto, estado, envio, gastos: [...], fila: { fondo, anterior, depositos, gastado, saldo, pagado, reintegro } }
 */
export async function descargarExcel(d) {
  if (!globalThis.XLSX) await cargarScript('vendor/xlsx.full.min.js');
  const XLSX = globalThis.XLSX;
  const f = d.fila;
  const cab = [
    [`Rendición de gastos N° ${d.numero}`],
    ['Persona', d.persona], ['Proyecto', d.proyecto], ['Estado', ESTADOS[d.estado].texto], ['Enviada', d.envio ? fechaLegible(d.envio) : '—'],
    [],
    ['Fondo recibido', f.fondo], ['Gastado', f.gastado], [f.saldo < 0 ? 'Saldo a favor de la persona' : 'Saldo a favor de la empresa', Math.abs(f.saldo)],
    [],
  ];
  const enc = ['N°', 'Fecha', 'Comercio', 'Categoría', 'Monto (CLP)', 'Boleta', 'Nota'];
  const filas = d.gastos.map((g, i) => [i + 1, serieExcel(g.fecha), g.comercio || '', g.categoria, Number(g.monto) || 0,
    g.sinBoleta ? `Sin boleta: ${g.motivoSinBoleta || ''}` : 'Sí (ver PDF)', g.nota || '']);
  const total = ['', '', '', 'Total', f.gastado, '', ''];
  const aoa = [...cab, enc, ...filas, total];
  const ws = XLSX.utils.aoa_to_sheet(aoa);
  const r0 = cab.length; // fila del encabezado de la tabla
  for (let r = r0 + 1; r <= r0 + filas.length; r++) {
    const cf = ws[XLSX.utils.encode_cell({ r, c: 1 })]; if (cf && cf.t === 'n') cf.z = 'dd-mm-yyyy';
    const cm = ws[XLSX.utils.encode_cell({ r, c: 4 })]; if (cm) cm.z = '"$" #,##0';
  }
  for (const r of [6, 7, 8, r0 + filas.length + 1]) {
    for (const c of [1, 4]) { const x = ws[XLSX.utils.encode_cell({ r, c })]; if (x && x.t === 'n') x.z = '"$" #,##0'; }
  }
  ws['!cols'] = [{ wch: 6 }, { wch: 12 }, { wch: 28 }, { wch: 14 }, { wch: 14 }, { wch: 30 }, { wch: 36 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Rendición');
  const cats = [['Categoría', 'Total (CLP)'], ...porCategoria(d.gastos)];
  const wc = XLSX.utils.aoa_to_sheet(cats);
  for (let r = 1; r < cats.length; r++) { const x = wc[XLSX.utils.encode_cell({ r, c: 1 })]; if (x) x.z = '"$" #,##0'; }
  wc['!cols'] = [{ wch: 16 }, { wch: 14 }];
  XLSX.utils.book_append_sheet(wb, wc, 'Por categoría');
  const bin = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  descargar(nombreArchivo(d, 'xlsx'), new Blob([bin], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
}

function medidas(dataURL) {
  return new Promise(res => { const i = new Image(); i.onload = () => res({ w: i.naturalWidth, h: i.naturalHeight }); i.onerror = () => res(null); i.src = dataURL; });
}

/** PDF de la rendición: resumen, tabla de gastos y una página de anexo por cada dos boletas. */
export async function descargarPdf(d, { alAvanzar } = {}) {
  if (!(window.jspdf && window.jspdf.jsPDF)) await cargarScript('vendor/jspdf.umd.min.js');
  const doc = new window.jspdf.jsPDF({ unit: 'mm', format: 'letter' });
  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), M = 16;
  const f = d.fila;
  let y = M;
  const tinta = () => doc.setTextColor(28, 31, 35), tenue = () => doc.setTextColor(91, 97, 104);

  doc.setFont('helvetica', 'bold'); doc.setFontSize(16); tinta();
  doc.text(`Rendición de gastos N° ${d.numero}`, M, y + 4); y += 11;
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); tenue();
  doc.text(`${d.persona}  ·  ${d.proyecto}  ·  ${ESTADOS[d.estado].texto}${d.envio ? `  ·  enviada ${fechaLegible(d.envio)}` : ''}`, M, y); y += 9;

  // Resumen: fondo, gastado y saldo
  const cajas = [['Fondo recibido', clp(f.fondo)], ['Gastado', clp(f.gastado)], [f.saldo < 0 ? 'Saldo a favor de la persona' : 'Saldo a favor de la empresa', clp(Math.abs(f.saldo))]];
  const cw = (W - 2 * M - 8) / 3;
  cajas.forEach(([t, v], i) => {
    const x = M + i * (cw + 4);
    doc.setDrawColor(226, 224, 218); doc.roundedRect(x, y, cw, 16, 2, 2);
    doc.setFontSize(8.5); tenue(); doc.text(t, x + 3, y + 5.5);
    doc.setFont('helvetica', 'bold'); doc.setFontSize(12); tinta(); doc.text(v, x + 3, y + 12.5); doc.setFont('helvetica', 'normal');
  });
  y += 22;
  if (f.pagado || f.reintegro) { doc.setFontSize(9.5); tenue(); doc.text(`${f.pagado ? `Pagado a la persona: ${clp(f.pagado)}` : ''}${f.pagado && f.reintegro ? '  ·  ' : ''}${f.reintegro ? `Devuelto por la persona: ${clp(f.reintegro)}` : ''}`, M, y); y += 7; }

  // Tabla
  const cols = [[10, 'N°'], [22, 'Fecha'], [58, 'Comercio'], [28, 'Categoría'], [26, 'Monto'], [0, 'Boleta / nota']];
  cols[5][0] = W - 2 * M - cols.slice(0, 5).reduce((t, c) => t + c[0], 0);
  const encabezado = () => {
    doc.setFillColor(239, 237, 232); doc.rect(M, y, W - 2 * M, 7, 'F');
    doc.setFont('helvetica', 'bold'); doc.setFontSize(8.5); tinta();
    let x = M; for (const [w, t] of cols) { doc.text(t, t === 'Monto' ? x + w - 2 : x + 2, y + 4.8, t === 'Monto' ? { align: 'right' } : undefined); x += w; }
    doc.setFont('helvetica', 'normal'); y += 7;
  };
  encabezado();
  d.gastos.forEach((g, i) => {
    const det = g.sinBoleta ? `Sin boleta: ${g.motivoSinBoleta || ''}` : `Boleta en anexo${g.nota ? ' · ' + g.nota : ''}`;
    const lineasDet = doc.splitTextToSize(det, cols[5][0] - 4);
    const lineasCom = doc.splitTextToSize(g.comercio || '—', cols[2][0] - 4);
    const alto = Math.max(lineasDet.length, lineasCom.length) * 4 + 3;
    if (y + alto > H - M) { doc.addPage(); y = M; encabezado(); }
    doc.setFontSize(8.5); tinta();
    let x = M;
    doc.text(String(i + 1), x + 2, y + 4.5); x += cols[0][0];
    doc.text(fechaLegible(g.fecha), x + 2, y + 4.5); x += cols[1][0];
    doc.text(lineasCom, x + 2, y + 4.5); x += cols[2][0];
    doc.text(g.categoria, x + 2, y + 4.5); x += cols[3][0];
    doc.text(clp(g.monto), x + cols[4][0] - 2, y + 4.5, { align: 'right' }); x += cols[4][0];
    if (d.observados && d.observados.includes(g.id)) doc.setTextColor(138, 52, 16);
    doc.text(lineasDet, x + 2, y + 4.5); tinta();
    y += alto;
    doc.setDrawColor(239, 237, 232); doc.line(M, y, W - M, y);
  });
  doc.setFont('helvetica', 'bold'); doc.setFontSize(9.5);
  doc.text('Total', M + cols.slice(0, 4).reduce((t, c) => t + c[0], 0) - 2, y + 5.5, { align: 'right' });
  doc.text(clp(f.gastado), M + cols.slice(0, 5).reduce((t, c) => t + c[0], 0) - 2, y + 5.5, { align: 'right' });
  doc.setFont('helvetica', 'normal');

  // Anexo: dos boletas por página
  const conBoleta = d.gastos.map((g, i) => ({ g, n: i + 1 })).filter(x => !x.g.sinBoleta && x.g.archivoId);
  let k = 0;
  for (const { g, n } of conBoleta) {
    alAvanzar && alAvanzar(++k, conBoleta.length);
    const b = await datosBoleta(g.archivoId).catch(() => null);
    const arriba = (k - 1) % 2 === 0;
    if (arriba) { doc.addPage(); doc.setFont('helvetica', 'bold'); doc.setFontSize(11); tinta(); doc.text(`Anexo · boletas de la rendición N° ${d.numero}`, M, M + 2); doc.setFont('helvetica', 'normal'); }
    const y0 = arriba ? M + 8 : H / 2 + 4, alto = H / 2 - M - 14;
    doc.setFontSize(9); tenue();
    doc.text(`${n}. ${g.comercio || 'Sin comercio'} · ${fechaLegible(g.fecha)} · ${clp(g.monto)} · ${g.categoria}`, M, y0 + 3);
    if (b && /^image\//.test(b.mime)) {
      const m = await medidas(b.datos);
      if (m) {
        const esc = Math.min((W - 2 * M) / m.w, (alto - 6) / m.h);
        const fmt = /png/i.test(b.mime) ? 'PNG' : 'JPEG';
        doc.addImage(b.datos, fmt, M, y0 + 6, m.w * esc, m.h * esc);
      }
    } else {
      doc.text(b ? `La boleta es un archivo PDF (${b.nombre}): se entrega aparte.` : 'No se pudo cargar la boleta (conéctate a la nube para bajarla).', M, y0 + 10);
    }
  }
  descargar(nombreArchivo(d, 'pdf'), doc.output('blob'));
}

// ───────── v0.27 · Resumen del mes (Excel de varias hojas y PDF) ─────────
// d = { mesTexto, persona, proyectos: [{ nombre, gastos: [{ fecha, comercio, categoria, monto, nota, persona, sinBoleta }],
//        abonos: [{ fecha, monto, nota, persona }], gastado, abonado, porCobrar, anterior, porCategoria }],
//       personales: [{ fecha, comercio, categoria, monto, proyecto, persona }], abonos: [{ fecha, monto, proyecto, persona, nota }],
//       totales: { gastado, abonado, porCobrar, anterior, personal, nGastos } }
export const nombreArchivoMes = (d, ext) => `Gastos_${limpiar(d.mesTexto)}_${limpiar(d.persona)}.${ext}`;

const nombreHoja = (txt, usados) => {
  const base = String(txt || 'Proyecto').replace(/[\\/?*[\]:]/g, ' ').trim().slice(0, 28) || 'Proyecto';
  let n = base, i = 2;
  while (usados.has(n.toLowerCase())) n = `${base.slice(0, 26)} ${i++}`;
  usados.add(n.toLowerCase());
  return n;
};

export async function descargarExcelMes(d) {
  if (!globalThis.XLSX) await cargarScript('vendor/xlsx.full.min.js');
  const XLSX = globalThis.XLSX;
  const PESOS = '"$" #,##0';
  const wb = XLSX.utils.book_new();
  const usados = new Set(['resumen', 'abonos', 'personales']);
  const pon = (ws, r, c, valor, z, f) => {
    const ref = XLSX.utils.encode_cell({ r, c });
    ws[ref] = typeof valor === 'number' ? { t: 'n', v: valor, ...(f ? { f } : {}), ...(z ? { z } : {}) } : { t: 's', v: String(valor ?? '') };
    const rango = ws['!ref'] ? XLSX.utils.decode_range(ws['!ref']) : { s: { r: 0, c: 0 }, e: { r, c } };
    rango.e.r = Math.max(rango.e.r, r); rango.e.c = Math.max(rango.e.c, c);
    ws['!ref'] = XLSX.utils.encode_range(rango);
  };

  // Hoja «Resumen»: una fila por proyecto con fórmulas (por cobrar = gastado − abonado) y totales.
  const ws = {};
  pon(ws, 0, 0, `Gastos de ${d.mesTexto}`);
  pon(ws, 1, 0, `Persona: ${d.persona}`);
  const enc = ['Proyecto', 'Gastos', 'Gastado', 'Abonado', 'Por cobrar'];
  enc.forEach((t, c) => pon(ws, 3, c, t));
  const n = d.proyectos.length, r0 = 4;
  d.proyectos.forEach((p, i) => {
    const r = r0 + i;
    pon(ws, r, 0, p.nombre); pon(ws, r, 1, p.gastos.length);
    pon(ws, r, 2, p.gastado, PESOS); pon(ws, r, 3, p.abonado, PESOS);
    pon(ws, r, 4, p.porCobrar, PESOS, `C${r + 1}-D${r + 1}`);
  });
  const rt = r0 + n;
  pon(ws, rt, 0, 'Total');
  pon(ws, rt, 1, d.totales.nGastos, null, n ? `SUM(B${r0 + 1}:B${rt})` : null);
  pon(ws, rt, 2, d.totales.gastado, PESOS, n ? `SUM(C${r0 + 1}:C${rt})` : null);
  pon(ws, rt, 3, d.totales.abonado, PESOS, n ? `SUM(D${r0 + 1}:D${rt})` : null);
  pon(ws, rt, 4, d.totales.porCobrar, PESOS, n ? `C${rt + 1}-D${rt + 1}` : null);
  let r = rt + 2;
  if (d.totales.anterior) { pon(ws, r, 0, 'Por cobrar de meses anteriores'); pon(ws, r, 4, d.totales.anterior, PESOS); r++; pon(ws, r, 0, 'Acumulado por cobrar'); pon(ws, r, 4, d.totales.porCobrar + d.totales.anterior, PESOS); r++; }
  if (d.totales.personal) { pon(ws, r, 0, 'Gastos personales (no se cobran)'); pon(ws, r, 4, d.totales.personal, PESOS); r++; }
  ws['!cols'] = [{ wch: 34 }, { wch: 9 }, { wch: 14 }, { wch: 14 }, { wch: 14 }];
  XLSX.utils.book_append_sheet(wb, ws, 'Resumen');

  // Una hoja por proyecto: gastos del mes con su total y los abonos de ese proyecto.
  for (const p of d.proyectos) {
    const filas = p.gastos.map((g, i) => [i + 1, serieExcel(g.fecha), g.comercio || '', g.categoria, Number(g.monto) || 0, g.persona || '', g.sinBoleta ? 'Sin boleta' : 'Con boleta', g.nota || '']);
    const aoa = [[p.nombre], [`${d.mesTexto} · ${d.persona}`], [], ['N°', 'Fecha', 'Comercio', 'Categoría', 'Monto (CLP)', 'Persona', 'Boleta', 'Nota'], ...filas];
    const hoja = XLSX.utils.aoa_to_sheet(aoa);
    for (let k = 0; k < filas.length; k++) {
      const cf = hoja[XLSX.utils.encode_cell({ r: 4 + k, c: 1 })]; if (cf && cf.t === 'n') cf.z = 'dd-mm-yyyy';
      const cm = hoja[XLSX.utils.encode_cell({ r: 4 + k, c: 4 })]; if (cm) cm.z = PESOS;
    }
    const rf = 4 + filas.length;
    pon(hoja, rf, 3, 'Total gastado'); pon(hoja, rf, 4, p.gastado, PESOS, filas.length ? `SUM(E5:E${rf})` : null);
    pon(hoja, rf + 1, 3, 'Abonado'); pon(hoja, rf + 1, 4, p.abonado, PESOS);
    pon(hoja, rf + 2, 3, 'Por cobrar'); pon(hoja, rf + 2, 4, p.porCobrar, PESOS, `E${rf + 1}-E${rf + 2}`);
    hoja['!cols'] = [{ wch: 6 }, { wch: 12 }, { wch: 28 }, { wch: 14 }, { wch: 14 }, { wch: 20 }, { wch: 12 }, { wch: 34 }];
    XLSX.utils.book_append_sheet(wb, hoja, nombreHoja(p.nombre, usados));
  }

  // Abonos y personales
  const wa = XLSX.utils.aoa_to_sheet([['Fecha', 'Proyecto', 'Persona', 'Monto (CLP)', 'Nota'], ...d.abonos.map(a => [serieExcel(a.fecha), a.proyecto, a.persona || '', Number(a.monto) || 0, a.nota || ''])]);
  for (let k = 1; k <= d.abonos.length; k++) { const cf = wa[XLSX.utils.encode_cell({ r: k, c: 0 })]; if (cf && cf.t === 'n') cf.z = 'dd-mm-yyyy'; const cm = wa[XLSX.utils.encode_cell({ r: k, c: 3 })]; if (cm) cm.z = PESOS; }
  wa['!cols'] = [{ wch: 12 }, { wch: 30 }, { wch: 20 }, { wch: 14 }, { wch: 34 }];
  XLSX.utils.book_append_sheet(wb, wa, 'Abonos');
  if (d.personales.length) {
    const wp = XLSX.utils.aoa_to_sheet([['Fecha', 'Comercio', 'Categoría', 'Proyecto', 'Persona', 'Monto (CLP)'], ...d.personales.map(g => [serieExcel(g.fecha), g.comercio || '', g.categoria, g.proyecto, g.persona || '', Number(g.monto) || 0])]);
    for (let k = 1; k <= d.personales.length; k++) { const cf = wp[XLSX.utils.encode_cell({ r: k, c: 0 })]; if (cf && cf.t === 'n') cf.z = 'dd-mm-yyyy'; const cm = wp[XLSX.utils.encode_cell({ r: k, c: 5 })]; if (cm) cm.z = PESOS; }
    wp['!cols'] = [{ wch: 12 }, { wch: 26 }, { wch: 14 }, { wch: 28 }, { wch: 20 }, { wch: 14 }];
    XLSX.utils.book_append_sheet(wb, wp, 'Personales');
  }
  const bin = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  descargar(nombreArchivoMes(d, 'xlsx'), new Blob([bin], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
}

/** PDF del mes: resumen por proyecto, abonos y el detalle de gastos de cada proyecto (sin las boletas). */
export async function descargarPdfMes(d) {
  if (!(window.jspdf && window.jspdf.jsPDF)) await cargarScript('vendor/jspdf.umd.min.js');
  const doc = new window.jspdf.jsPDF({ unit: 'mm', format: 'letter' });
  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), M = 16;
  let y = M;
  const tinta = () => doc.setTextColor(28, 31, 35), tenue = () => doc.setTextColor(91, 97, 104);
  const salto = alto => { if (y + alto > H - M) { doc.addPage(); y = M; } };
  const fila = (cols, { negrita = false, fondo = false } = {}) => {
    if (fondo) { doc.setFillColor(239, 237, 232); doc.rect(M, y, W - 2 * M, 7, 'F'); }
    doc.setFont('helvetica', negrita ? 'bold' : 'normal'); doc.setFontSize(9); tinta();
    let x = M;
    for (const [w, t, der] of cols) { doc.text(String(t), der ? x + w - 2 : x + 2, y + 4.8, der ? { align: 'right' } : undefined); x += w; }
    y += 7; doc.setDrawColor(239, 237, 232); doc.line(M, y, W - M, y);
  };
  doc.setFont('helvetica', 'bold'); doc.setFontSize(16); tinta(); doc.text(`Gastos de ${d.mesTexto}`, M, y + 4); y += 10;
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); tenue(); doc.text(`${d.persona}  ·  ${d.totales.nGastos} gastos`, M, y); y += 9;
  const cajas = [['Gastado', clp(d.totales.gastado)], ['Abonado', clp(d.totales.abonado)], ['Por cobrar', clp(d.totales.porCobrar)]];
  const cw = (W - 2 * M - 8) / 3;
  cajas.forEach(([t, v], i) => {
    const x = M + i * (cw + 4);
    doc.setDrawColor(226, 224, 218); doc.roundedRect(x, y, cw, 16, 2, 2);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); tenue(); doc.text(t, x + 3, y + 5.5);
    doc.setFont('helvetica', 'bold'); doc.setFontSize(12); tinta(); doc.text(v, x + 3, y + 12.5);
  });
  y += 22;
  doc.setFont('helvetica', 'bold'); doc.setFontSize(11); tinta(); doc.text('Por proyecto', M, y + 3); y += 7;
  const cp = [[76, 'Proyecto'], [20, 'Gastos', true], [28, 'Gastado', true], [28, 'Abonado', true], [W - 2 * M - 152, 'Por cobrar', true]];
  fila(cp, { negrita: true, fondo: true });
  for (const p of d.proyectos) { salto(8); fila([[76, p.nombre.slice(0, 40)], [20, p.gastos.length, true], [28, clp(p.gastado), true], [28, clp(p.abonado), true], [W - 2 * M - 152, clp(p.porCobrar), true]]); }
  salto(8); fila([[76, 'Total'], [20, d.totales.nGastos, true], [28, clp(d.totales.gastado), true], [28, clp(d.totales.abonado), true], [W - 2 * M - 152, clp(d.totales.porCobrar), true]], { negrita: true });
  if (d.totales.anterior) { y += 2; doc.setFont('helvetica', 'normal'); doc.setFontSize(9); tenue(); doc.text(`Por cobrar de meses anteriores: ${clp(d.totales.anterior)}  ·  Acumulado: ${clp(d.totales.porCobrar + d.totales.anterior)}`, M, y + 3); y += 6; }
  if (d.totales.personal) { y += 2; doc.setFont('helvetica', 'normal'); doc.setFontSize(9); tenue(); doc.text(`Gastos personales (no se cobran): ${clp(d.totales.personal)}`, M, y + 3); y += 6; }
  if (d.abonos.length) {
    y += 6; salto(30); doc.setFont('helvetica', 'bold'); doc.setFontSize(11); tinta(); doc.text('Abonos recibidos', M, y + 3); y += 7;
    fila([[24, 'Fecha'], [70, 'Proyecto'], [46, 'Persona'], [W - 2 * M - 140, 'Monto', true]], { negrita: true, fondo: true });
    for (const a of d.abonos) { salto(8); fila([[24, fechaLegible(a.fecha)], [70, a.proyecto.slice(0, 38)], [46, (a.persona || '').slice(0, 24)], [W - 2 * M - 140, clp(a.monto), true]]); }
  }
  for (const p of d.proyectos) {
    doc.addPage(); y = M;
    doc.setFont('helvetica', 'bold'); doc.setFontSize(13); tinta(); doc.text(p.nombre, M, y + 4); y += 9;
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); tenue(); doc.text(`Gastado ${clp(p.gastado)}  ·  Abonado ${clp(p.abonado)}  ·  Por cobrar ${clp(p.porCobrar)}`, M, y); y += 7;
    const cg = [[10, 'N°'], [22, 'Fecha'], [58, 'Comercio'], [28, 'Categoría'], [26, 'Monto', true], [W - 2 * M - 144, 'Nota']];
    fila(cg, { negrita: true, fondo: true });
    p.gastos.forEach((g, i) => {
      salto(8);
      fila([[10, i + 1], [22, fechaLegible(g.fecha)], [58, (g.comercio || '—').slice(0, 30)], [28, g.categoria], [26, clp(g.monto), true], [W - 2 * M - 144, (g.sinBoleta ? 'Sin boleta' : g.nota || '').slice(0, 30)]]);
    });
    salto(8); fila([[10, ''], [22, ''], [58, ''], [28, 'Total'], [26, clp(p.gastado), true], [W - 2 * M - 144, '']], { negrita: true });
  }
  descargar(nombreArchivoMes(d, 'pdf'), doc.output('blob'));
}
