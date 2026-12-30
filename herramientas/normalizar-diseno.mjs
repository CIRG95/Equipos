// herramientas/normalizar-diseno.mjs — v0.29 · Lleva los CSS a la cuadrícula de 8 y a la escala tipográfica.
// Espacios (padding, margin, gap) y alturas: múltiplos de 8 con medio paso de 4. Radios: 4 / 8 / 12 / 16. Tamaños de letra: 12·14·16·20·24·32·40.
// Es idempotente: correrlo de nuevo no cambia nada. Uso: node herramientas/normalizar-diseno.mjs [--ver]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ARCHIVOS = ['app/sistema.css', 'modulos/equipos/equipos.css', 'modulos/vuelos/vuelos.css', 'modulos/seguimiento/seguimiento.css',
  'modulos/monografias/monografias.css', 'modulos/gastos/gastos.css', 'modulos/administracion/administracion.css', 'modulos/planificacion/planificacion.css'];

const cercano = (n, lista) => lista.reduce((m, x) => (Math.abs(x - n) < Math.abs(m - n) || (Math.abs(x - n) === Math.abs(m - n) && x > m) ? x : m), lista[0]);
const ESPACIO = [0, 4, 8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 96, 112, 128];
export const espacio = n => (n <= 2 ? n : n > 128 ? n : cercano(n, ESPACIO)); // más de 128: alturas de mapas y paneles, se dejan como están
export const radio = n => (n <= 2 ? n : n >= 99 ? n : n <= 5 ? 4 : n <= 9 ? 8 : n <= 13 ? 12 : 16);
export const letra = n => cercano(n, [12, 14, 16, 20, 24, 32, 40]);

const PROP = /(?<![-\w])(padding(?:-(?:top|right|bottom|left))?|margin(?:-(?:top|right|bottom|left))?|gap|row-gap|column-gap|min-height|height|border-radius|font-size)(\s*:\s*)([^;{}]+)/g;
function valor(prop, v) {
  if (/[()]/.test(v) || /var\b|calc|env|min|max|clamp/.test(v)) return v;        // funciones: a mano
  const imp = (v.match(/\s*!important\s*$/) || [''])[0];
  const cuerpo = v.slice(0, v.length - imp.length);
  return cuerpo.replace(/(-?)(\d+(?:\.\d+)?)px/g, (m, neg, num) => {
    const n = parseFloat(num);
    let r;
    if (prop === 'font-size') r = letra(n);
    else if (prop === 'border-radius') r = radio(n);
    else if (prop === 'height') r = n < 32 ? n : espacio(n);                      // barras, puntos e íconos chicos se quedan
    else r = espacio(n);
    return `${r === 0 ? '' : neg}${r}px`;
  }) + imp;
}
let total = 0;
for (const f of ARCHIVOS) {
  const ruta = path.join(RAIZ, f), antes = fs.readFileSync(ruta, 'utf8');
  let cambios = 0;
  const despues = antes.replace(PROP, (m, prop, sep, v) => { const nv = valor(prop, v); if (nv !== v) cambios++; return prop + sep + nv; });
  if (despues !== antes && !process.argv.includes('--ver')) fs.writeFileSync(ruta, despues);
  console.log(`${f}: ${cambios} cambios`); total += cambios;
}
console.log(`Total: ${total}`);
