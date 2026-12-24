// modulos/gastos/lector.js — v0.28 · Lectura automática de la boleta (OCR en el teléfono o el computador, sin enviar la foto a ningún lado).
// Dos partes:
//   1) INTERPRETACIÓN (pura, se prueba con node --test): de las líneas de texto saca monto, fecha, comercio y categoría sugeridos.
//   2) LECTOR (usa el navegador): prepara la foto y la lee con Tesseract (archivos propios en vendor/ocr/, sin internet después de la primera vez).
// Todo lo que se lee es una SUGERENCIA: la persona confirma o elige a mano el texto que quiere usar.

import { CATEGORIAS } from './modelo.js';

// ───────── 1) Interpretación ─────────

/** Importes que aparecen en un texto (entre $100 y $5.000.000): «$ 12.340» → [12340]. */
export function importesEn(t) {
  const re = /\d{1,3}(?:[.,]\s?\d{3})+|\d{3,}/g, out = [];
  let m;
  while ((m = re.exec(String(t)))) { const n = parseInt(m[0].replace(/[.,\s]/g, ''), 10); if (n >= 100 && n < 5000000) out.push(n); }
  return out;
}

/** Texto elegido a mano («$ 12.340», «12340», «12 340») → monto entero, o null. */
export function montoDeTexto(t) {
  const m = String(t).match(/\d{1,3}(?:[.,]\s?\d{3})+|\d{2,}/g);
  if (!m) return null;
  for (const x of m) { const n = parseInt(x.replace(/[.,\s]/g, ''), 10); if (n > 0 && n < 50000000) return n; }
  return null;
}

/** Fecha en un texto (dd/mm/aaaa, dd-mm-aa, aaaa-mm-dd) → «aaaa-mm-dd» o null. Solo años 2020–2040. */
export function fechaDeTexto(t) {
  let m, y, mo, d;
  if ((m = t.match(/(\d{4})\s*[-\/.]\s*(\d{1,2})\s*[-\/.]\s*(\d{1,2})/))) { y = +m[1]; mo = +m[2]; d = +m[3]; }
  else if ((m = t.match(/(\d{1,2})\s*[-\/.]\s*(\d{1,2})\s*[-\/.]\s*(\d{4})/))) { d = +m[1]; mo = +m[2]; y = +m[3]; }
  else if ((m = t.match(/(\d{1,2})\s*[-\/.]\s*(\d{1,2})\s*[-\/.]\s*(\d{2})\b/))) { d = +m[1]; mo = +m[2]; y = 2000 + +m[3]; }
  else return null;
  if (y < 2020 || y > 2040 || mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

/** Monto: prefiere «Total a pagar», luego «Total», «Monto»; ignora subtotal, neto, IVA, impuestos y vuelto. Sin palabra clave, el mayor importe. */
export function detectarMonto(lineas) {
  const CLAVES = [[/total\s*a\s*pagar/i, 4], [/\btotal\b/i, 3], [/monto/i, 2], [/a\s*pagar|importe/i, 2]];
  const MALAS = /sub\s*-?\s*total|neto|\biva\b|iev|fepp|\bief\b|descuent|impuesto|propina|vuelto|afecto|exento|cant\b|unit/i;
  let mejor = null;
  lineas.forEach((l, i) => {
    let sc = 0;
    for (const [re, p] of CLAVES) if (re.test(l)) sc = Math.max(sc, p);
    if (!sc || MALAS.test(l)) return;
    let am = importesEn(l);
    if (!am.length && lineas[i + 1]) am = importesEn(lineas[i + 1]);
    if (!am.length) return;
    if (!mejor || sc >= mejor.sc) mejor = { sc, n: am[am.length - 1] };
  });
  if (!mejor) lineas.forEach(l => { if (MALAS.test(l)) return; for (const v of importesEn(l).filter(x => x >= 500)) if (!mejor || v > mejor.n) mejor = { sc: 0, n: v }; });
  return mejor ? mejor.n : null;
}

export function detectarFecha(lineas) {
  const orden = [...lineas.keys()].filter(i => /fecha/i.test(lineas[i])).concat([...lineas.keys()].filter(i => !/fecha/i.test(lineas[i])));
  for (const i of orden) { const f = fechaDeTexto(lineas[i]); if (f) return f; }
  return null;
}

/** Comercio: «Razón social», o la línea de arriba del RUT, o la primera línea con letras que no sea un dato de la boleta. */
export function detectarComercio(L) {
  const SALTAR = /^(rut|r\.?\s?u\.?\s?t|boleta|factura|nro|n[°º]|fecha|hora|v[aá]lido|compra|getnet|sii|www|http|tel|fono|direcc|giro|comuna|sucursal|cliente|se[ñn]ores|vendedor|caja|pos|trans|recibo|venta|descripci|producto|total|timbre|aprobaci|tarjeta|monto|comprobaci|pin\b|voucher|copia|cliente|aprobado|d[eé]bito|cr[eé]dito)/i;
  const letras = t => (t.match(/[A-Za-zÁÉÍÓÚÑáéíóúñ]/g) || []).length;
  for (let i = 0; i < Math.min(L.length, 25); i++) {
    const m = L[i].match(/r\.?\s?social\s*[:;\-]?\s*(.{5,})/i);
    if (m) return m[1].trim();
  }
  for (let i = 1; i < Math.min(L.length, 14); i++) {
    if (/^\s*\d{1,2}\.?\d{3}\.?\d{3}\s*[-–—]?\s*[\dkK]\s*$/.test(L[i])) {
      const p = L[i - 1].trim();
      if (p.length >= 4 && p.length <= 32 && letras(p) / p.length > 0.7 && !SALTAR.test(p)) return p;
    }
  }
  for (let i = 0; i < Math.min(L.length, 14); i++) {
    const t = L[i].trim();
    if (t.length >= 5 && letras(t) >= 5 && letras(t) / t.length > 0.6 && !SALTAR.test(t)) return t;
  }
  return null;
}

/** Categoría sugerida (una de CATEGORIAS) según el texto de la boleta, o null. */
export function detectarCategoria(texto) {
  const comb = /diesel|di[eé]sel|bencina|combustible|adblue|copec|petrobras|shell\b|enex|gasolin/i;
  if (comb.test(texto)) return 'Combustible';
  if (/hotel|hostal|hosteria|hosped|residencial|caba[ñn]a|alojamiento|airbnb/i.test(texto)) return 'Alojamiento';
  if (/sandwich|s[aá]ndwich|empanada|restaur|caf[eé]|pizza|burger|almuerzo|pedidosya|panader|minimarket|supermerc|bebida|cevicher|comida|kiosco|market/i.test(texto)) return 'Alimentación';
  if (/peaje|televia|p[oó]rtico/i.test(texto)) return 'Peajes';
  if (/estacionamiento|taxi|uber|cabify|pasaje|bus\b|metro/i.test(texto)) return 'Movilización';
  if (/ferreter|sodimac|easy\b|construmart|materiales|herramienta/i.test(texto)) return 'Materiales';
  return null;
}

/** De las líneas leídas, todo lo que se puede sugerir. */
export function interpretarBoleta(lineas) {
  const L = lineas.map(x => String(x).trim()).filter(Boolean);
  const cat = detectarCategoria(L.join('\n'));
  return { lineas: L, monto: detectarMonto(L), fecha: detectarFecha(L), comercio: (detectarComercio(L) || '').slice(0, 60) || null, categoria: CATEGORIAS.includes(cat) ? cat : null };
}

// ───────── 2) Lector (navegador) ─────────

/** Foto → lienzo gris con contraste estirado y tamaño parejo (2000 px el lado largo como mucho). */
export async function prepararFoto(archivo) {
  const bmp = await createImageBitmap(archivo, { imageOrientation: 'from-image' }).catch(() => new Promise((res, rej) => { const u = URL.createObjectURL(archivo), i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = u; }));
  const w = bmp.width, h = bmp.height, largo = Math.max(w, h);
  const k = largo > 2000 ? 2000 / largo : largo < 1400 ? 1600 / largo : 1;
  const W = Math.round(w * k), H = Math.round(h * k);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'); x.drawImage(bmp, 0, 0, W, H);
  const id = x.getImageData(0, 0, W, H), d = id.data, hist = new Uint32Array(256);
  for (let i = 0; i < d.length; i += 4) { const g = (d[i] * 299 + d[i + 1] * 587 + d[i + 2] * 114) / 1000 | 0; d[i] = d[i + 1] = d[i + 2] = g; hist[g]++; }
  const tot = W * H; let acc = 0, lo = 0, hi = 255;
  for (let i = 0; i < 256; i++) { acc += hist[i]; if (acc > tot * 0.01) { lo = i; break; } }
  acc = 0; for (let i = 255; i >= 0; i--) { acc += hist[i]; if (acc > tot * 0.01) { hi = i; break; } }
  if (hi - lo < 40) { lo = 0; hi = 255; }
  const sc = 255 / (hi - lo);
  for (let i = 0; i < d.length; i += 4) { const g = Math.max(0, Math.min(255, (d[i] - lo) * sc)); d[i] = d[i + 1] = d[i + 2] = g; }
  x.putImageData(id, 0, 0);
  return c;
}

let trabajador = null, base = '', progreso = null;
function cargarScriptOcr(url) {
  return new Promise((res, rej) => { if (globalThis.Tesseract) return res(); const s = document.createElement('script'); s.src = url; s.onload = res; s.onerror = () => rej(new Error('No se pudo cargar el lector de boletas.')); document.head.appendChild(s); });
}
async function obtenerTrabajador(carpeta) {
  if (trabajador && base === carpeta) return trabajador;
  base = carpeta;
  const abs = new URL(carpeta, document.baseURI).href;
  trabajador = (async () => {
    await cargarScriptOcr(abs + 'tesseract.min.js');
    const w = await globalThis.Tesseract.createWorker('spa', 1, {
      workerPath: abs + 'worker.min.js', corePath: abs + 'core', langPath: abs + 'lang', gzip: true, workerBlobURL: false, cacheMethod: 'none',
      logger: m => { if (progreso) progreso(m); },
    });
    await w.setParameters({ preserve_interword_spaces: '1' });
    return w;
  })().catch(e => { trabajador = null; throw e; });
  return trabajador;
}
const lineasDe = data => (data.lines || []).map(l => (l.text || '').replace(/\s+/g, ' ').trim()).filter(Boolean);

/**
 * Lee una foto de boleta. archivo: File/Blob. opciones: { carpeta: 'vendor/ocr/' (relativa a la página), onProgreso(texto, 0..1) }.
 * Devuelve { lineas, monto, fecha, comercio, categoria } (cualquiera puede ser null). Si la primera lectura no encuentra monto, prueba otra forma de leer.
 */
export async function leerBoleta(archivo, { carpeta = 'vendor/ocr/', onProgreso = null } = {}) {
  progreso = m => {
    if (!onProgreso) return;
    if (m.status === 'recognizing text') onProgreso(`Leyendo la boleta… ${Math.round(m.progress * 100)}%`, m.progress);
    else if (/loading|initializ/.test(m.status || '')) onProgreso('Preparando el lector (solo la primera vez)…', m.progress || 0);
  };
  if (onProgreso) onProgreso('Preparando la foto…', null);
  const lienzo = await prepararFoto(archivo);
  const w = await obtenerTrabajador(carpeta);
  let lineas = lineasDe((await w.recognize(lienzo)).data);
  let r = interpretarBoleta(lineas);
  if (r.monto == null) { // segunda forma de leer: texto suelto (sirve con fondos cargados)
    if (onProgreso) onProgreso('Probando otra forma de leer…', 0.5);
    await w.setParameters({ tessedit_pageseg_mode: '11' });
    const r2 = interpretarBoleta(lineasDe((await w.recognize(lienzo)).data));
    await w.setParameters({ tessedit_pageseg_mode: '6' });
    if (r2.monto != null || r2.lineas.length > r.lineas.length) r = r2;
  }
  if (onProgreso) onProgreso('', null);
  return r;
}

// ───────── 3) Panel de lectura dentro del formulario (lo usan Sistema y Terreno) ─────────

const ESTILO = `.lb-lect{margin:.5rem 0;padding:.6rem .7rem;border:1px solid rgba(127,127,127,.35);border-radius:10px;font-size:.9rem;line-height:1.35}
.lb-lect b{font-weight:600}.lb-lect .lb-est{margin:0}.lb-lect details{margin-top:.4rem}.lb-lect summary{cursor:pointer;opacity:.8}
.lb-lin{display:flex;gap:.35rem;align-items:center;flex-wrap:wrap;padding:.25rem 0;border-top:1px solid rgba(127,127,127,.2)}
.lb-lin span{flex:1 1 12rem;min-width:0;overflow-wrap:anywhere}
.lb-lin button{font:inherit;font-size:.8rem;padding:.2rem .55rem;border-radius:999px;border:1px solid currentColor;background:transparent;color:inherit;cursor:pointer;opacity:.85}
.lb-lin button:active{opacity:1}`;

/**
 * Lee la boleta y llena lo que esté vacío del formulario. Siempre es sugerencia: se muestra qué se leyó y las líneas de texto,
 * para tocar la que sirva y usarla como monto, fecha o comercio.
 *  zona: elemento donde se muestra el estado. archivo: File de la foto (los PDF no se leen).
 *  aplicar(campo, valor): campo = 'monto' (entero) | 'fecha' ('aaaa-mm-dd') | 'comercio' | 'categoria'.
 *  vacio(campo): true si el campo aún no tiene nada (solo entonces se llena solo; lo escrito a mano no se pisa).
 */
export async function pintarLectura(zona, archivo, { aplicar, vacio = () => true, carpeta = 'vendor/ocr/', leer = leerBoleta } = {}) {
  if (!zona) return null;
  if (!document.getElementById('lb-estilo')) { const s = document.createElement('style'); s.id = 'lb-estilo'; s.textContent = ESTILO; document.head.appendChild(s); }
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  zona.innerHTML = '';
  if (!archivo || !/^image\//.test(archivo.type || '')) return null;
  const marca = Symbol('lectura'); zona._lectura = marca;
  const pintar = (txt) => { if (zona._lectura === marca) zona.innerHTML = `<div class="lb-lect"><p class="lb-est" role="status">${esc(txt)}</p></div>`; };
  pintar('Leyendo la boleta… (la primera vez demora un poco más)');
  let r;
  try { r = await leer(archivo, { carpeta, onProgreso: t => { if (t) pintar(t); } }); }
  catch (e) { console.warn('Lectura de boleta:', e); pintar('No pude leer la boleta. Escribe los datos a mano.'); return null; }
  if (zona._lectura !== marca) return r; // llegó otra foto mientras tanto
  const puestos = [];
  if (r.monto != null && vacio('monto')) { aplicar('monto', r.monto); puestos.push('monto'); }
  if (r.fecha && vacio('fecha')) { aplicar('fecha', r.fecha); puestos.push('fecha'); }
  if (r.comercio && vacio('comercio')) { aplicar('comercio', r.comercio); puestos.push('comercio'); }
  if (r.categoria && vacio('categoria')) { aplicar('categoria', r.categoria); puestos.push('categoría'); }
  const resumen = puestos.length ? `Leí de la boleta: ${puestos.join(', ')}. Revísalo antes de guardar.` : r.lineas.length ? 'Leí texto pero no pude estar seguro de los datos. Toca una línea para usarla.' : 'No encontré texto en la foto. Escribe los datos a mano.';
  const filas = r.lineas.slice(0, 40).map((l, i) => `<div class="lb-lin"><span>${esc(l)}</span>${montoDeTexto(l) ? `<button type="button" data-i="${i}" data-c="monto">Monto</button>` : ''}${fechaDeTexto(l) ? `<button type="button" data-i="${i}" data-c="fecha">Fecha</button>` : ''}<button type="button" data-i="${i}" data-c="comercio">Comercio</button></div>`).join('');
  zona.innerHTML = `<div class="lb-lect"><p class="lb-est" role="status">${esc(resumen)}</p>${filas ? `<details><summary>Ver el texto leído y elegir</summary>${filas}</details>` : ''}</div>`;
  zona.querySelectorAll('.lb-lin button').forEach(b => b.addEventListener('click', () => {
    const l = r.lineas[+b.dataset.i], c = b.dataset.c;
    if (c === 'monto') aplicar('monto', montoDeTexto(l)); else if (c === 'fecha') aplicar('fecha', fechaDeTexto(l)); else aplicar('comercio', l.slice(0, 60));
    b.style.opacity = '.4';
  }));
  return r;
}
