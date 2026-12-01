// herramientas/generar-tema-oscuro.mjs — v0.24 · Genera app/tema-oscuro.css a partir de los CSS de la app.
// Cada regla que fija un color claro (fondos, bordes) u oscuro (texto) se repite bajo html[data-tema="oscuro"]
// con el color equivalente en oscuro. Así el tema claro no se toca y no hay que mantener dos paletas a mano.
// Uso: node herramientas/generar-tema-oscuro.mjs   (construir.sh lo corre antes de empaquetar)
// Las variables de :root y los ajustes finos van a mano en app/tema-oscuro-base.css (se antepone al resultado).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const FUENTES = [
  'app/sistema.css', 'modulos/equipos/equipos.css', 'modulos/vuelos/vuelos.css', 'modulos/seguimiento/seguimiento.css',
  'modulos/monografias/monografias.css', 'modulos/gastos/gastos.css', 'modulos/administracion/administracion.css',
  'modulos/planificacion/planificacion.css', 'app/estilo-documento.css',
];
const RAIZ_TEMA = 'html[data-tema="oscuro"]';

// ── Color ──
export function hexARgb(h) {
  h = h.replace('#', '');
  if (h.length === 3 || h.length === 4) h = [...h].map(c => c + c).join('');
  return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
}
export function rgbAHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
export function hslAHex([h, s, l]) {
  const a = s * Math.min(l, 1 - l);
  const f = n => { const k = (n + h / 30) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
  return '#' + [f(0), f(8), f(4)].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
}
const hexDe = h => hslAHex(rgbAHsl(hexARgb(h)));

// Fondo: lo claro pasa a oscuro conservando el tono (los tintes quedan como tintes oscuros). Lo medio y lo oscuro se queda.
export function fondoOscuro(hex) {
  const [h, s, l] = rgbAHsl(hexARgb(hex));
  if (l < 0.55) return hexDe(hex);
  return hslAHex([h, s * 0.55, 0.12 + (1 - l) * 0.55]);
}
// Texto: lo oscuro pasa a claro; lo muy claro (texto blanco sobre bandas de color) y lo medio se quedan.
export function textoOscuro(hex) {
  const [h, s, l] = rgbAHsl(hexARgb(hex));
  if (l >= 0.55) return hexDe(hex);
  return hslAHex([h, Math.min(1, s * 0.85), Math.min(0.9, 0.98 - l * 0.85)]);
}
// Borde: lo claro pasa a una línea oscura apenas más clara que el fondo.
export function bordeOscuro(hex) {
  const [h, s, l] = rgbAHsl(hexARgb(hex));
  if (l < 0.6) return hexDe(hex);
  return hslAHex([h, s * 0.5, 0.17 + (1 - l) * 0.5]);
}

// ── Lectura del CSS (sin dependencias): reglas con sus @media; se ignoran @keyframes y @font-face ──
function quitarComentarios(css) { return css.replace(/\/\*[\s\S]*?\*\//g, ''); }
export function leerReglas(css) {
  css = quitarComentarios(css);
  const salida = [];
  let i = 0;
  function bloque(contexto) {
    let ini = i;
    while (i < css.length) {
      const c = css[i];
      if (c === '}') { i++; return; }
      if (c === '{') {
        const cab = css.slice(ini, i).trim();
        i++;
        if (/^@(media|supports)/.test(cab)) { bloque(contexto.concat(cab)); }
        else if (cab.startsWith('@')) { let n = 1; while (i < css.length && n) { if (css[i] === '{') n++; else if (css[i] === '}') n--; i++; } }
        else {
          let fin = i, prof = 1;
          while (fin < css.length && prof) { if (css[fin] === '{') prof++; else if (css[fin] === '}') prof--; fin++; }
          salida.push({ selector: cab, cuerpo: css.slice(i, fin - 1), contexto });
          i = fin;
        }
        ini = i;
      } else if (c === ';') { i++; ini = i; }   // @import / @charset
      else i++;
    }
  }
  bloque([]);
  return salida;
}
function declaraciones(cuerpo) {
  const decls = []; let actual = '', parentesis = 0, comillas = null;
  for (const ch of cuerpo) {
    if (comillas) { actual += ch; if (ch === comillas) comillas = null; continue; }
    if (ch === '"' || ch === "'") { comillas = ch; actual += ch; continue; }
    if (ch === '(') parentesis++;
    if (ch === ')') parentesis--;
    if (ch === ';' && !parentesis) { decls.push(actual); actual = ''; continue; }
    actual += ch;
  }
  if (actual.trim()) decls.push(actual);
  return decls.map(d => { const k = d.indexOf(':'); return k < 0 ? null : { prop: d.slice(0, k).trim(), valor: d.slice(k + 1).trim() }; }).filter(Boolean);
}
const RE_HEX = /#[0-9A-Fa-f]{8}\b|#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3}\b/g;
const tieneHex = v => /#[0-9A-Fa-f]{3,8}\b/.test(v);
const clase = prop => {
  if (/^(background|background-color|background-image)$/.test(prop)) return 'fondo';
  if (/^(color|fill|stroke|text-shadow|caret-color)$/.test(prop)) return 'texto';
  if (/^(border|outline)(-(top|right|bottom|left))?(-color)?$/.test(prop)) return 'borde';
  if (prop === 'accent-color') return 'texto';
  if (prop.startsWith('--')) return /(bg|papel|rayado|surface|line|soft|faint|borde)/.test(prop) ? 'fondo' : 'texto';
  return null;
};
const convertir = (valor, f) => valor.replace(RE_HEX, h => (h.length === 9 ? h : f(h.length === 5 ? h.slice(0, 4) : h)));

/** Devuelve las declaraciones oscuras de una regla ([] si no hay nada que cambiar). */
export function declOscuras(cuerpo) {
  const decls = declaraciones(cuerpo).filter(d => !/^\s*$/.test(d.prop));
  const salida = [];
  // Si el fondo de la regla es de color medio y no cambia (p. ej. amarillo), su texto oscuro debe quedarse como está.
  const fondosQuietos = decls.some(d => clase(d.prop) === 'fondo' && !d.prop.startsWith('--') && tieneHex(d.valor)
    && convertir(d.valor, fondoOscuro) === convertir(d.valor, hexDe) && (d.valor.match(RE_HEX) || []).some(h => { const l = rgbAHsl(hexARgb(h))[2]; return l > 0.3 && l < 0.85; }));
  for (const d of decls) {
    const c = clase(d.prop);
    if (!c || !tieneHex(d.valor)) continue;
    if (c === 'texto' && fondosQuietos && !d.prop.startsWith('--')) continue;
    const nuevo = convertir(d.valor, c === 'fondo' ? fondoOscuro : c === 'borde' ? bordeOscuro : textoOscuro);
    if (nuevo !== convertir(d.valor, hexDe)) salida.push(`${d.prop}:${nuevo}`);
  }
  return salida;
}

/** Archivo completo: variables a mano (antes) + reglas generadas + ajustes a mano (después), solo para pantalla (no al imprimir). */
export function cssCompleto() {
  const base = fs.readFileSync(path.join(RAIZ, 'app/tema-oscuro-base.css'), 'utf8');
  const [variables, ajustes = ''] = base.split('/* === AJUSTES === */');
  const cab = '/* app/tema-oscuro.css — ARCHIVO GENERADO con herramientas/generar-tema-oscuro.mjs (v0.24). No editar: las variables y los ajustes\n   van en app/tema-oscuro-base.css y el resto sale de los colores de cada CSS. Todo cuelga de html[data-tema="oscuro"]. */\n';
  return `${cab}@media screen{\n${variables.trim()}\n${generar()}\n${ajustes.trim()}\n}\n`;
}

export function generar() {
  const trozos = [];
  for (const rel of FUENTES) {
    const reglas = leerReglas(fs.readFileSync(path.join(RAIZ, rel), 'utf8'));
    const lineas = new Map(); // contexto → líneas
    for (const r of reglas) {
      if (/^:root$/.test(r.selector.trim())) continue;   // variables de :root: a mano en tema-oscuro-base.css
      const d = declOscuras(r.cuerpo);
      if (!d.length) continue;
      const sel = r.selector.split(',').map(s => s.trim()).filter(Boolean)
        .map(s => (s.startsWith('.mod-') || /^(body|html)\b/.test(s)) ? `${RAIZ_TEMA} ${s.replace(/^html\b\s*/, '')}`.trim() : `${RAIZ_TEMA} ${s}`).join(', ');
      const clave = r.contexto.join(' | ');
      if (!lineas.has(clave)) lineas.set(clave, []);
      lineas.get(clave).push(`${sel}{${d.join('; ')};}`);
    }
    trozos.push(`/* ── ${rel} ── */`);
    for (const [ctx, ls] of lineas) {
      if (!ctx) trozos.push(...ls);
      else trozos.push(`${ctx.split(' | ').map(c => c + '{').join('\n')}\n${ls.join('\n')}\n${ctx.split(' | ').map(() => '}').join('')}`);
    }
  }
  return trozos.join('\n');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  fs.writeFileSync(path.join(RAIZ, 'app/tema-oscuro.css'), cssCompleto());
  console.log(`app/tema-oscuro.css: ${(fs.statSync(path.join(RAIZ, 'app/tema-oscuro.css')).size / 1024).toFixed(1)} KB`);
}
