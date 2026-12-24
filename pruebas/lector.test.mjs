// Interpretación del texto de una boleta (datos ficticios). El OCR en sí se prueba en el navegador.
import test from 'node:test';
import assert from 'node:assert/strict';
import { interpretarBoleta, importesEn, montoDeTexto, fechaDeTexto, detectarCategoria } from '../modulos/gastos/lector.js';

test('importes y montos elegidos a mano', () => {
  assert.deepEqual(importesEn('TOTAL $ 12.340'), [12340]);
  assert.equal(montoDeTexto('$ 29.700'), 29700);
  assert.equal(montoDeTexto('12340'), 12340);
  assert.equal(montoDeTexto('sin numeros'), null);
});

test('fechas en formatos chilenos', () => {
  assert.equal(fechaDeTexto('Fecha: 21/12/2026'), '2026-12-21');
  assert.equal(fechaDeTexto('21-12-26 14:05'), '2026-12-21');
  assert.equal(fechaDeTexto('2026-12-03'), '2026-12-03');
  assert.equal(fechaDeTexto('31/13/2026'), null);
  assert.equal(fechaDeTexto('12/12/1999'), null);
});

test('boleta de minimarket: toma Total, no subtotal ni IVA, y sugiere Alimentación', () => {
  const r = interpretarBoleta(['MINIMARKET LOS ALAMOS', '76.123.456-7', 'BOLETA ELECTRONICA N 123', 'Fecha: 21/12/2026', 'Pan x2 1.200', 'Subtotal 2.168', 'IVA 412', 'TOTAL $ 2.580']);
  assert.equal(r.monto, 2580);
  assert.equal(r.fecha, '2026-12-21');
  assert.equal(r.comercio, 'MINIMARKET LOS ALAMOS');
  assert.equal(r.categoria, 'Alimentación');
});

test('el comercio es la línea sobre el RUT y no un dato del comprobante', () => {
  const r = interpretarBoleta(['COPIA CLIENTE', 'Comprobación por PIN', 'PETROBRAS ESTACION SUR', '77.000.111-2', 'Monto 29.700']);
  assert.equal(r.comercio, 'PETROBRAS ESTACION SUR');
  assert.equal(r.monto, 29700);
});

test('categorías', () => {
  assert.equal(detectarCategoria('Diesel 30 lt'), 'Combustible');
  assert.equal(detectarCategoria('Peaje Ruta 5'), 'Peajes');
  assert.equal(detectarCategoria('Comida rapida Autopista los Libertadores sandwich'), 'Alimentación');
  assert.equal(detectarCategoria('Hostal Andino'), 'Alojamiento');
  assert.equal(detectarCategoria('algo raro'), null);
});

test('texto vacío no inventa nada', () => {
  const r = interpretarBoleta([]);
  assert.deepEqual([r.monto, r.fecha, r.comercio, r.categoria], [null, null, null, null]);
});
