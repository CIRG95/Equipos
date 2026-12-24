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

/** Foto → { lienzo gris con contraste estirado, vista en color, W, H } con tamaño parejo (2000 px el lado largo como mucho). */
export async function prepararFoto(archivo) {
  const bmp = await createImageBitmap(archivo, { imageOrientation: 'from-image' }).catch(() => new Promise((res, rej) => { const u = URL.createObjectURL(archivo), i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = u; }));
  const w = bmp.width, h = bmp.height, largo = Math.max(w, h);
  const k = largo > 2000 ? 2000 / largo : largo < 1400 ? 1600 / largo : 1;
  const W = Math.round(w * k), H = Math.round(h * k);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'); x.drawImage(bmp, 0, 0, W, H);
  const vista = c.toDataURL('image/jpeg', 0.78); // la misma foto en color, para mostrarla con los recuadros de texto encima
  const id = x.getImageData(0, 0, W, H), d = id.data, hist = new Uint32Array(256);
  for (let i = 0; i < d.length; i += 4) { const g = (d[i] * 299 + d[i + 1] * 587 + d[i + 2] * 114) / 1000 | 0; d[i] = d[i + 1] = d[i + 2] = g; hist[g]++; }
  const tot = W * H; let acc = 0, lo = 0, hi = 255;
  for (let i = 0; i < 256; i++) { acc += hist[i]; if (acc > tot * 0.01) { lo = i; break; } }
  acc = 0; for (let i = 255; i >= 0; i--) { acc += hist[i]; if (acc > tot * 0.01) { hi = i; break; } }
  if (hi - lo < 40) { lo = 0; hi = 255; }
  const sc = 255 / (hi - lo);
  for (let i = 0; i < d.length; i += 4) { const g = Math.max(0, Math.min(255, (d[i] - lo) * sc)); d[i] = d[i + 1] = d[i + 2] = g; }
  x.putImageData(id, 0, 0);
  return { lienzo: c, vista, W, H };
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
/** Palabras con su recuadro y las líneas (grupos de palabras a la misma altura, de izquierda a derecha). */
function palabrasDe(data) {
  const palabras = [];
  (data.lines || []).forEach(ln => (ln.words || []).forEach(w => {
    const t = (w.text || '').trim();
    if (t && w.bbox) palabras.push({ text: t, x0: w.bbox.x0, y0: w.bbox.y0, x1: w.bbox.x1, y1: w.bbox.y1, conf: w.confidence });
  }));
  const orden = palabras.map((_, i) => i).sort((a, b) => (palabras[a].y0 + palabras[a].y1) - (palabras[b].y0 + palabras[b].y1));
  const grupos = []; let cur = null;
  for (const i of orden) {
    const w = palabras[i], cy = (w.y0 + w.y1) / 2, h = w.y1 - w.y0;
    if (cur && Math.abs(cy - cur.cy) < Math.max(h, cur.h) * 0.6) { cur.ids.push(i); cur.cy = (cur.cy * (cur.ids.length - 1) + cy) / cur.ids.length; cur.h = Math.max(cur.h, h); }
    else { cur = { ids: [i], cy, h }; grupos.push(cur); }
  }
  const lineas = grupos.map(g => { g.ids.sort((a, b) => palabras[a].x0 - palabras[b].x0); return g.ids; });
  return { palabras, lineas };
}
const buenas = pal => pal.filter(w => w.conf > 70 && /[A-Za-z0-9]{3,}/.test(w.text)).length;
const textoLinea = (pal, ids) => ids.map(i => pal[i].text).join(' ');

/** Palabras de la foto que corresponden a lo detectado, para dejarlas marcadas de entrada. */
function marcasIniciales(pal, lineasIdx, r) {
  const sel = { monto: [], fecha: [], comercio: [], nota: [] };
  if (r.monto != null) {
    let mejor = null;
    lineasIdx.forEach(ids => ids.forEach(i => { if (importesEn(pal[i].text).includes(r.monto) && montoDeTexto(pal[i].text) === r.monto) { const total = /otal|monto|pagar/i.test(textoLinea(pal, ids)); if (!mejor || total || !mejor.total) mejor = { i, total }; } }));
    if (mejor) sel.monto = [mejor.i];
  }
  if (r.fecha) { const i = pal.findIndex(w => fechaDeTexto(w.text) === r.fecha); if (i >= 0) sel.fecha = [i]; }
  if (r.comercio) { const ids = lineasIdx.find(l => textoLinea(pal, l).trim().slice(0, 60) === r.comercio); if (ids) sel.comercio = ids.slice(); }
  return sel;
}

/**
 * Lee una foto de boleta. archivo: File/Blob. opciones: { carpeta: 'vendor/ocr/' (relativa a la página), onProgreso(texto, 0..1) }.
 * Devuelve { lineas, monto, fecha, comercio, categoria, palabras, lineasIdx, W, H, vista, sel } (cualquiera de los datos puede ser null).
 * `palabras` trae el recuadro de cada palabra en la foto `vista` (W×H), para poder elegir el texto tocándolo.
 */
export async function leerBoleta(archivo, { carpeta = 'vendor/ocr/', onProgreso = null } = {}) {
  progreso = m => {
    if (!onProgreso) return;
    if (m.status === 'recognizing text') onProgreso(`Leyendo la boleta… ${Math.round(m.progress * 100)}%`, m.progress);
    else if (/loading|initializ/.test(m.status || '')) onProgreso('Preparando el lector (solo la primera vez)…', m.progress || 0);
  };
  if (onProgreso) onProgreso('Preparando la foto…', null);
  const { lienzo, vista, W, H } = await prepararFoto(archivo);
  const w = await obtenerTrabajador(carpeta);
  let { palabras, lineas } = palabrasDe((await w.recognize(lienzo)).data);
  let r = interpretarBoleta(lineas.map(l => textoLinea(palabras, l)));
  if (r.monto == null) { // segunda forma de leer: texto suelto (sirve con fondos cargados)
    if (onProgreso) onProgreso('Probando otra forma de leer…', 0.5);
    await w.setParameters({ tessedit_pageseg_mode: '11' });
    const d2 = palabrasDe((await w.recognize(lienzo)).data);
    await w.setParameters({ tessedit_pageseg_mode: '6' });
    const r2 = interpretarBoleta(d2.lineas.map(l => textoLinea(d2.palabras, l)));
    if (r2.monto != null || buenas(d2.palabras) > buenas(palabras)) { r = r2; palabras = d2.palabras; lineas = d2.lineas; }
  }
  if (onProgreso) onProgreso('', null);
  return { ...r, palabras, lineasIdx: lineas, W, H, vista, sel: marcasIniciales(palabras, lineas, r) };
}

// ───────── 3) Panel de lectura dentro del formulario (lo usan Sistema y Terreno) ─────────

const ESTILO = `.lb-lect{margin:.5rem 0;padding:.6rem .7rem;border:1px solid rgba(127,127,127,.35);border-radius:10px;font-size:.9rem;line-height:1.35}
.lb-lect p{margin:.15rem 0}.lb-ayuda{opacity:.75;font-size:.85rem}
.lb-seg{display:flex;gap:.4rem;flex-wrap:wrap;margin:.5rem 0}
.lb-seg button{font:inherit;font-size:.85rem;font-weight:600;display:flex;gap:.4rem;align-items:center;padding:.3rem .7rem;border-radius:999px;border:1px solid rgba(127,127,127,.5);background:transparent;color:inherit;cursor:pointer}
.lb-seg button i{width:.6rem;height:.6rem;border-radius:50%;display:inline-block}
.lb-seg button.on{border-width:2px;background:rgba(127,127,127,.14)}
.lb-foto{position:relative;overflow:auto;max-height:62vh;border:1px solid rgba(127,127,127,.35);border-radius:10px;background:rgba(127,127,127,.06)}
.lb-stage{position:relative;width:100%}
.lb-stage img{display:block;width:100%;height:auto;user-select:none;-webkit-user-drag:none;pointer-events:none}
.lb-w{position:absolute;margin:0;padding:0;border:1px solid transparent;border-radius:3px;background:transparent;cursor:pointer;min-width:6px;min-height:6px}
.lb-foto.rec .lb-w{border-color:rgba(31,78,121,.4)}
.lb-w.s-monto{background:rgba(31,150,90,.38);border-color:#1f8f5a}
.lb-w.s-fecha{background:rgba(40,110,200,.38);border-color:#286ec8}
.lb-w.s-comercio{background:rgba(150,70,190,.36);border-color:#9646be}
.lb-w.s-nota{background:rgba(210,140,0,.38);border-color:#d28c00}
.lb-tools{display:flex;gap:.4rem;align-items:center;flex-wrap:wrap;margin-top:.5rem;font-size:.85rem}
.lb-tools button{font:inherit;padding:.2rem .65rem;border-radius:8px;border:1px solid rgba(127,127,127,.5);background:transparent;color:inherit;cursor:pointer}
.lb-tools label{margin-left:auto;display:flex;gap:.35rem;align-items:center;cursor:pointer}`;

const CAMPOS = { monto: ['Monto', false, '#1f8f5a'], fecha: ['Fecha', false, '#286ec8'], comercio: ['Comercio', true, '#9646be'], nota: ['Nota', true, '#d28c00'] };

/**
 * Lee la boleta y muestra la foto con el texto encontrado: se elige qué llenar (Monto, Fecha, Comercio, Nota) y se toca la palabra en la foto.
 * Antes de eso llena solo lo que esté vacío (lo escrito a mano no se pisa) y deja marcado en la foto lo que leyó. Todo es sugerencia.
 *  zona: elemento donde va el panel. archivo: File de la foto (los PDF no se leen).
 *  aplicar(campo, valor): campo = 'monto' (entero) | 'fecha' ('aaaa-mm-dd') | 'comercio' | 'nota' | 'categoria'.
 *  vacio(campo): true si el campo aún no tiene nada. ocultar: elemento con la vista previa de la foto, que se oculta cuando aparece esta (opcional).
 *  cambiar(): abre el selector de foto (opcional; da el botón «Cambiar foto»).
 */
export async function pintarLectura(zona, archivo, { aplicar, vacio = () => true, ocultar = null, cambiar = null, carpeta = 'vendor/ocr/', leer = leerBoleta } = {}) {
  if (!zona) return null;
  if (!document.getElementById('lb-estilo')) { const s = document.createElement('style'); s.id = 'lb-estilo'; s.textContent = ESTILO; document.head.appendChild(s); }
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  zona.innerHTML = '';
  if (ocultar) ocultar.hidden = false;
  if (!archivo || !/^image\//.test(archivo.type || '')) return null;
  const marca = Symbol('lectura'); zona._lectura = marca;
  const mensaje = txt => { if (zona._lectura === marca) zona.innerHTML = `<div class="lb-lect"><p class="lb-est" role="status">${esc(txt)}</p></div>`; };
  mensaje('Leyendo la boleta… (la primera vez demora un poco más)');
  let r;
  try { r = await leer(archivo, { carpeta, onProgreso: t => { if (t) mensaje(t); } }); }
  catch (e) { console.warn('Lectura de boleta:', e); mensaje('No pude leer la boleta. Escribe los datos a mano.'); return null; }
  if (zona._lectura !== marca) return r; // llegó otra foto mientras tanto

  const puestos = [];
  if (r.monto != null && vacio('monto')) { aplicar('monto', r.monto); puestos.push('monto'); }
  if (r.fecha && vacio('fecha')) { aplicar('fecha', r.fecha); puestos.push('fecha'); }
  if (r.comercio && vacio('comercio')) { aplicar('comercio', r.comercio); puestos.push('comercio'); }
  if (r.categoria && vacio('categoria')) { aplicar('categoria', r.categoria); puestos.push('categoría'); }
  const resumen = puestos.length ? `Leí de la boleta: ${puestos.join(', ')}. Revísalo antes de guardar.` : r.palabras && r.palabras.length ? 'Leí texto pero no pude estar seguro de los datos. Elígelos tocando la foto.' : 'No encontré texto en la foto. Escribe los datos a mano.';
  if (!r.palabras || !r.palabras.length || !r.vista) { mensaje(resumen); return r; }

  const sel = { monto: [...(r.sel?.monto || [])], fecha: [...(r.sel?.fecha || [])], comercio: [...(r.sel?.comercio || [])], nota: [] };
  let activo = 'monto', zoom = 1;
  zona.innerHTML = `<div class="lb-lect"><p class="lb-est" role="status">${esc(resumen)}</p>
    <p class="lb-ayuda">Elige qué quieres llenar y toca las palabras de la foto. Si las letras son chicas, acerca con +.</p>
    <div class="lb-seg">${Object.entries(CAMPOS).map(([k, [n, , c]]) => `<button type="button" data-f="${k}"><i style="background:${c}"></i>${n}</button>`).join('')}</div>
    <div class="lb-foto rec"><div class="lb-stage"><img alt="Boleta" src="${r.vista}"></div></div>
    <div class="lb-tools"><button type="button" data-z="-" aria-label="Alejar">−</button><button type="button" data-z="+" aria-label="Acercar">+</button><span data-zt>100%</span>${cambiar ? '<button type="button" data-cambiar>Cambiar foto</button>' : ''}<label><input type="checkbox" checked data-rec> Ver recuadros</label></div></div>`;
  if (ocultar) ocultar.hidden = true;
  const stage = zona.querySelector('.lb-stage'), foto = zona.querySelector('.lb-foto');
  const frag = document.createDocumentFragment();
  r.palabras.forEach((w, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'lb-w'; b.dataset.i = i; b.title = w.text; b.setAttribute('aria-label', w.text);
    b.style.left = (w.x0 / r.W * 100) + '%'; b.style.top = (w.y0 / r.H * 100) + '%';
    b.style.width = ((w.x1 - w.x0) / r.W * 100) + '%'; b.style.height = ((w.y1 - w.y0) / r.H * 100) + '%';
    frag.appendChild(b);
  });
  stage.appendChild(frag);
  const nodos = stage.querySelectorAll('.lb-w');
  const pintarSel = () => {
    nodos.forEach(n => { n.className = 'lb-w'; });
    for (const k of Object.keys(sel)) sel[k].forEach(i => { if (nodos[i]) nodos[i].className = `lb-w s-${k}`; });
    zona.querySelectorAll('.lb-seg button').forEach(b => b.classList.toggle('on', b.dataset.f === activo));
  };
  const llenar = k => {
    const txt = [...sel[k]].sort((a, b) => a - b).map(i => r.palabras[i].text).join(' ');
    if (!sel[k].length) return;
    if (k === 'monto') { const n = montoDeTexto(txt); if (n) aplicar('monto', n); }
    else if (k === 'fecha') { const f = fechaDeTexto(txt); if (f) aplicar('fecha', f); }
    else aplicar(k, txt.slice(0, k === 'comercio' ? 60 : 200));
  };
  stage.addEventListener('click', ev => {
    const b = ev.target.closest('.lb-w'); if (!b) return;
    const i = +b.dataset.i, cur = sel[activo], pos = cur.indexOf(i);
    for (const o of Object.keys(sel)) if (o !== activo) { const p = sel[o].indexOf(i); if (p >= 0) sel[o].splice(p, 1); }
    if (pos >= 0) cur.splice(pos, 1); else if (CAMPOS[activo][1]) cur.push(i); else sel[activo] = [i];
    llenar(activo); pintarSel();
  });
  zona.querySelector('.lb-seg').addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) { activo = b.dataset.f; pintarSel(); } });
  const aplicarZoom = () => { stage.style.width = (zoom * 100) + '%'; zona.querySelector('[data-zt]').textContent = Math.round(zoom * 100) + '%'; };
  zona.querySelector('.lb-tools').addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.z) { zoom = Math.max(1, Math.min(4, zoom + (b.dataset.z === '+' ? 0.5 : -0.5))); aplicarZoom(); }
    else if (b.hasAttribute('data-cambiar') && cambiar) cambiar();
  });
  zona.querySelector('[data-rec]').addEventListener('change', ev => foto.classList.toggle('rec', ev.target.checked));
  pintarSel();
  return r;
}
