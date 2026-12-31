// Escribe en index.html la política de seguridad de contenido (CSP) y la política de referente.
// Los dos scripts en línea de la página se autorizan por su huella (sha256), así no hace falta 'unsafe-inline' en scripts.
// Se ejecuta en construir.sh; si cambia un script en línea, la huella se recalcula sola.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

for (const rel of ['../index.html', '../terreno/index.html']) aplicar(new URL(rel, import.meta.url));

function aplicar(ARCHIVO) {
let html = readFileSync(ARCHIVO, 'utf8');
const sha = t => `'sha256-${createHash('sha256').update(t).digest('base64')}'`;
const huellas = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => sha(m[1]));
// atributos onerror/onload en línea (se autorizan con 'unsafe-hashes' y su huella exacta)
const manejadores = [...html.matchAll(/\son(?:error|load)="([^"]*)"/g)].map(m => sha(m[1].replace(/&quot;/g, '"')));

const directivas = [
  "default-src 'self' file:",
  `script-src 'self' file: 'wasm-unsafe-eval' https://accounts.google.com ${huellas.join(' ')}`,
  ...(manejadores.length ? [`script-src-attr 'unsafe-hashes' ${manejadores.join(' ')}`] : []),
  "style-src 'self' file: 'unsafe-inline' https://accounts.google.com",
  "img-src 'self' file: data: blob: https:",
  "font-src 'self' file: data:",
  "connect-src 'self' file: blob: data: https:",
  "worker-src 'self' file: blob:",
  "frame-src https://accounts.google.com https://drive.google.com blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const bloque = `<!-- seguridad:inicio (lo escribe herramientas/politica-seguridad.mjs) -->
  <meta http-equiv="Content-Security-Policy" content="${directivas}">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <!-- seguridad:fin -->`;
if (/<!-- seguridad:inicio[\s\S]*?seguridad:fin -->/.test(html)) html = html.replace(/<!-- seguridad:inicio[\s\S]*?seguridad:fin -->/, bloque);
else html = html.replace(/<meta charset="utf-8">/i, m => `${m}\n  ${bloque}`);
writeFileSync(ARCHIVO, html);
}
