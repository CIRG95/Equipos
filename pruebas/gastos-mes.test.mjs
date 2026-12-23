// pruebas/gastos-mes.test.mjs — v0.27 · Gastos 0.2: gastos personales y resumen del mes (sin navegador). Solo datos ficticios.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resumenMes, mesesConDatos, nombreMes, sumarMeses, mesDe, esPersonal, libroCuenta, resumenProyecto } from '../modulos/gastos/modelo.js';

let k = 0;
const id = p => `${p}${++k}`;
const A = 'ana', B = 'beto', P1 = 'p-norte', P2 = 'p-sur';
const g = (monto, fecha, proyectoId = P1, personaId = A, extra = {}) => ({ id: id('g'), monto, fecha, proyectoId, personaId, categoria: 'Otros', creadoEn: `${fecha}T10:00:00Z`, ...extra });
const ab = (monto, fecha, proyectoId = P1, personaId = A, extra = {}) => ({ id: id('e'), tipo: 'deposito', monto, fecha, proyectoId, personaId, creadoEn: `${fecha}T09:00:00Z`, ...extra });

test('meses: nombre, suma y mes de una fecha', () => {
  assert.equal(nombreMes('2026-12'), 'Diciembre 2026');
  assert.equal(nombreMes('2026-13'), '');
  assert.equal(sumarMeses('2026-01', -1), '2025-12');
  assert.equal(sumarMeses('2026-12', 1), '2027-01');
  assert.equal(mesDe('2026-12-05'), '2026-12');
});

test('resumen del mes: gastado − abonado = por cobrar, por proyecto', () => {
  const gastos = [g(10000, '2026-12-02'), g(5000, '2026-12-20'), g(7000, '2026-12-10', P2), g(999, '2026-11-30')];
  const eventos = [ab(8000, '2026-12-05'), ab(2000, '2026-12-06', P2)];
  const r = resumenMes({ mes: '2026-12', gastos, eventos });
  assert.deepEqual(r.proyectos.map(p => [p.proyectoId, p.gastado, p.abonado, p.porCobrar]), [[P1, 15000, 8000, 7000], [P2, 7000, 2000, 5000]]);
  assert.deepEqual([r.totales.gastado, r.totales.abonado, r.totales.porCobrar, r.totales.nGastos], [22000, 10000, 12000, 3]);
  assert.equal(r.abonos.length, 2);
});

test('los gastos personales no se cobran: salen de los totales y se listan aparte', () => {
  const gastos = [g(10000, '2026-12-02'), g(3500, '2026-12-03', P1, A, { personal: true })];
  const r = resumenMes({ mes: '2026-12', gastos, eventos: [] });
  assert.equal(r.totales.gastado, 10000);
  assert.equal(r.totales.personal, 3500);
  assert.equal(r.personales.length, 1);
  assert.ok(esPersonal(r.personales[0]));
});

test('un proyecto con solo abonos en el mes también aparece', () => {
  const r = resumenMes({ mes: '2026-12', gastos: [], eventos: [ab(5000, '2026-12-09', P2)] });
  assert.deepEqual(r.proyectos.map(p => [p.proyectoId, p.gastado, p.abonado, p.porCobrar]), [[P2, 0, 5000, -5000]]);
});

test('filtra por persona y por proyecto', () => {
  const gastos = [g(1000, '2026-12-02', P1, A), g(2000, '2026-12-02', P1, B), g(4000, '2026-12-02', P2, A)];
  assert.equal(resumenMes({ mes: '2026-12', gastos, eventos: [], personaId: A }).totales.gastado, 5000);
  assert.equal(resumenMes({ mes: '2026-12', gastos, eventos: [], personaId: A, proyectoId: P2 }).totales.gastado, 4000);
  assert.equal(resumenMes({ mes: '2026-12', gastos, eventos: [] }).totales.gastado, 7000);
});

test('lo que quedó por cobrar de meses anteriores se muestra aparte (anterior y acumulado)', () => {
  const gastos = [g(6000, '2026-11-10'), g(4000, '2026-12-10')];
  const eventos = [ab(2000, '2026-11-15')];
  const p = resumenMes({ mes: '2026-12', gastos, eventos }).proyectos[0];
  assert.equal(p.anterior, 4000);
  assert.equal(p.porCobrar, 4000);
  assert.equal(p.acumulado, 8000);
});

test('gastos y abonos eliminados (papelera) no cuentan', () => {
  const gastos = [g(10000, '2026-12-02'), g(9000, '2026-12-03', P1, A, { eliminadoEn: '2026-12-04T00:00:00Z' })];
  const eventos = [ab(1000, '2026-12-05', P1, A, { eliminadoEn: '2026-12-06T00:00:00Z' })];
  const r = resumenMes({ mes: '2026-12', gastos, eventos });
  assert.equal(r.totales.gastado, 10000);
  assert.equal(r.totales.abonado, 0);
});

test('lista de meses: con datos, y siempre el mes de hoy', () => {
  const m = mesesConDatos({ gastos: [g(1, '2026-10-01')], eventos: [ab(1, '2026-11-01')], hoy: '2026-12-23' });
  assert.deepEqual(m, ['2026-12', '2026-11', '2026-10']);
});

test('un gasto personal queda fuera del libro de la cuenta y del resumen del proyecto', () => {
  const gastos = [g(10000, '2026-12-02'), g(3500, '2026-12-03', P1, A, { personal: true })];
  const lb = libroCuenta({ rendiciones: [], gastos, eventos: [], personaId: A, proyectoId: P1 });
  assert.equal(lb.borrador.gastado, 10000);
  assert.equal(lb.borrador.gastos.length, 1);
  assert.equal(resumenProyecto({ proyectoId: P1, rendiciones: [], gastos, eventos: [] }).gastado, 10000);
});
