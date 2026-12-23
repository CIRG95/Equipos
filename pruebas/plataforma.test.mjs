// pruebas/plataforma.test.mjs — v0.27 · «+ Nuevo» por rol, novedades y modo práctica (solo lógica; la pantalla se prueba en el navegador).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { opcionesNuevo, htmlNuevo } from '../app/nuevo.js';
import { NOVEDADES } from '../app/puesta-en-marcha.js';
import { PRACTICA, sembrarPractica } from '../compartido/practica.js';
import { respaldoSemanal } from '../compartido/respaldo.js';
import { clp } from '../compartido/util.js';
import { VERSION_SISTEMA } from '../app/version.js';

test('«+ Nuevo»: cada rol ve solo lo que puede crear', () => {
  const t = opcionesNuevo('terreno').map(o => o.texto);
  assert.ok(t.includes('Gasto con boleta') && t.includes('Proyecto técnico'));
  assert.ok(!t.includes('Proyecto (encargo)'));
  const d = opcionesNuevo('direccion').map(o => o.texto);
  assert.ok(d.includes('Proyecto (encargo)') && !d.includes('Gasto con boleta'));
  const r = opcionesNuevo('rrhh').map(o => o.texto);
  assert.ok(r.includes('Gasto con boleta') && r.includes('Persona'));
});

test('«+ Nuevo»: con un proyecto filtrado, el gasto se abre en ese proyecto', () => {
  assert.equal(opcionesNuevo('terreno', 'p1')[0].href, '#/gastos/nuevo/p1');
  assert.equal(opcionesNuevo('terreno')[0].href, '#/gastos/nuevo');
  assert.match(htmlNuevo(opcionesNuevo('terreno')), /role="menuitem"/);
});

test('las novedades parten por la versión actual y no están vacías', () => {
  assert.equal(NOVEDADES[0].version, VERSION_SISTEMA);
  assert.ok(NOVEDADES.every(n => n.items.length && n.titulo));
});

test('en pruebas (sin navegador) el modo práctica está apagado', () => { assert.equal(PRACTICA, false); });

test('sembrarPractica no siembra si ya hay personas, y siembra con datos inventados si no', async () => {
  const llamadas = [];
  const base = {
    guardarPersona: async d => { llamadas.push(['persona', d.nombre]); return { id: 'p' + llamadas.length, ...d }; },
    guardarProyecto: async d => { llamadas.push(['proyecto', d.nombre]); return { id: 'y' + llamadas.length, ...d }; },
    Gastos: { fijarPersona() {}, guardarGasto: async g => { llamadas.push(['gasto', g.monto, !!g.personal]); return g; }, registrarDeposito: async d => { llamadas.push(['abono', d.monto, d.origen]); } },
    hoyISO: () => '2026-12-23',
  };
  globalThis.localStorage = { setItem() {}, getItem() { return null; } };
  assert.equal(await sembrarPractica({ ...base, listarPersonas: async () => [{ id: 'x' }] }), false);
  assert.equal(llamadas.length, 0);
  const r = await sembrarPractica({ ...base, listarPersonas: async () => [] });
  assert.ok(r);
  assert.equal(llamadas.filter(l => l[0] === 'persona').length, 3);
  assert.equal(llamadas.filter(l => l[0] === 'proyecto').length, 3);
  assert.equal(llamadas.filter(l => l[0] === 'gasto').length, 6);
  assert.equal(llamadas.filter(l => l[0] === 'gasto' && l[2]).length, 1, 'un gasto personal de práctica');
  assert.deepEqual(llamadas.find(l => l[0] === 'abono'), ['abono', 50000, 'persona']);
  delete globalThis.localStorage;
});

test('respaldo semanal: al día no sube; vencido sube y anota; sin nube queda pendiente', async () => {
  const mem = {}; const leer = (k, d = '') => mem[k] || d; const escribir = (k, v) => { mem[k] = v; };
  const exportar = async () => ({ almacenes: {} });
  let subidos = [];
  const subir = async (n) => { subidos.push(n); return true; };
  assert.equal(await respaldoSemanal({ subir, leer, escribir, hoy: '2026-12-23', exportar }), 'subido');
  assert.deepEqual(subidos, ['respaldo-sistema_2026-12-23.json']);
  assert.equal(mem.env_respaldo, '2026-12-23');
  assert.equal(await respaldoSemanal({ subir, leer, escribir, hoy: '2026-12-29', exportar }), 'al-dia');
  assert.equal(await respaldoSemanal({ subir: async () => { throw new Error('x'); }, leer, escribir, hoy: '2026-12-30', exportar }), 'error');
  assert.equal(await respaldoSemanal({ subir: async () => false, leer, escribir, hoy: '2026-12-31', exportar }), 'pendiente');
  assert.equal(subidos.length, 1);
});

test('un solo formato de pesos', () => {
  assert.equal(clp(29700), '$29.700');
  assert.equal(clp(-1500), '−$1.500');
  assert.equal(clp(null), '$0');
});
