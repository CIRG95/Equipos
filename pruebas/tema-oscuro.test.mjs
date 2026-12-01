// pruebas/tema-oscuro.test.mjs — v0.24 · Modo oscuro: elección del tema y generador de colores oscuros.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { temaEfectivo, TEMAS } from '../app/tema.js';
import { fondoOscuro, textoOscuro, bordeOscuro, hexARgb, rgbAHsl, leerReglas, declOscuras, cssCompleto } from '../herramientas/generar-tema-oscuro.mjs';

const luz = h => rgbAHsl(hexARgb(h))[2];

test('temaEfectivo: claro por defecto; auto sigue al equipo', () => {
  assert.equal(temaEfectivo('claro', true), 'claro');
  assert.equal(temaEfectivo('oscuro', false), 'oscuro');
  assert.equal(temaEfectivo('auto', true), 'oscuro');
  assert.equal(temaEfectivo('auto', false), 'claro');
  assert.equal(temaEfectivo(undefined, true), 'claro');
  assert.deepEqual(TEMAS, ['claro', 'oscuro', 'auto']);
});

test('fondos claros pasan a oscuros; los de color medio u oscuro se quedan', () => {
  for (const h of ['#FFFFFF', '#F6F5F1', '#EFEDE8', '#FCEDE6', '#E3F2EF', '#D6D3CC']) assert.ok(luz(fondoOscuro(h)) < 0.3, h);
  for (const h of ['#1D5C63', '#8A3410', '#C2410C', '#D99A1C']) assert.equal(fondoOscuro(h), h);
  assert.ok(luz(fondoOscuro('#FFFFFF')) < luz(fondoOscuro('#B9B5AC')), 'lo más claro queda lo más oscuro');
});

test('texto oscuro pasa a claro con buen contraste; el blanco se queda', () => {
  for (const h of ['#1C1F23', '#43484E', '#5B6168', '#8A3410', '#1D5C63', '#0F766E', '#B42318']) assert.ok(luz(textoOscuro(h)) > 0.55, h);
  assert.equal(textoOscuro('#FFFFFF'), '#FFFFFF');
  assert.ok(luz(textoOscuro('#1C1F23')) > 0.8);
});

test('bordes claros pasan a líneas oscuras', () => {
  for (const h of ['#D6D3CC', '#E2E0DA', '#EFEDE8', '#B9D3D5']) { const l = luz(bordeOscuro(h)); assert.ok(l > 0.1 && l < 0.45, h + ' ' + l); }
  assert.equal(bordeOscuro('#1D5C63'), '#1D5C63');
});

test('leerReglas: respeta @media, ignora @keyframes y comentarios', () => {
  const r = leerReglas('/* x */ .a{color:#000} @media (max-width:600px){.b{background:#fff}} @keyframes g{from{color:#000}to{color:#fff}} .c{border:1px solid #ddd}');
  assert.deepEqual(r.map(x => x.selector), ['.a', '.b', '.c']);
  assert.deepEqual(r[1].contexto, ['@media (max-width:600px)']);
});

test('declOscuras: cambia fondo, texto y borde; deja lo demás; no toca el texto sobre un fondo medio fijo', () => {
  assert.deepEqual(declOscuras('background:#FFF; color:#1C1F23; padding:4px').map(d => d.split(':')[0]), ['background', 'color']);
  assert.deepEqual(declOscuras('border:1px solid #D6D3CC').map(d => d.split(':')[0]), ['border']);
  assert.deepEqual(declOscuras('background:#D99A1C; color:#1C1F23'), []);
  assert.deepEqual(declOscuras('background:var(--marca); color:#fff'), []);
});

test('app/tema-oscuro.css está al día con los CSS (si falla: node herramientas/generar-tema-oscuro.mjs)', () => {
  assert.equal(fs.readFileSync(new URL('../app/tema-oscuro.css', import.meta.url), 'utf8'), cssCompleto());
});
