// pruebas/vuelo-l3-control.test.mjs — Matrice 400 + Zenmuse L3 calzado con DJI Pilot 2 (caso medido en el control, dic-2026).
// Control: GSD 3,0 cm → 298,9 m · 15 m/s · LiDAR 40 % lateral / visible 62 % lateral / frontal 70 % → ruta 4 h 11 min (polígono Buena Esperanza).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calcularPlan, alturaParaGsd, gsdCm } from '../modulos/vuelos/calculo.js';
import { DRONES_BASE } from '../modulos/vuelos/drones.js';

const l3 = DRONES_BASE.find(d => d.id === 'm400-l3');
const rect = [[0, 0], [6000, 0], [6000, 2000], [0, 2000]];
const base = { dron: l3, altura: alturaParaGsd(l3, 3.0), traslapeFrontal: 0.7, traslapeLateral: 0.62, velocidad: 15, exposicion: 1 / 1000, reserva: 0.25, minDespegue: 3, minCambio: 5, segGiro: 8, puntos: rect, despegue: [3000, 1000] };

test('L3: GSD 3,0 cm da 298,9 m como el control', () => {
  assert.ok(Math.abs(base.altura - 298.9) < 0.3, `altura ${base.altura}`);
  assert.ok(Math.abs(gsdCm(l3, 298.9) - 3.0) < 0.01);
});

test('L3 LiDAR: separación = barrido 70° × (1 − 40 %), por sobre la de fotos (107° × 38 %)', () => {
  const r = calcularPlan({ ...base, modo: 'lidar', traslapeLateralLidar: 0.40 });
  const barrido = 2 * base.altura * Math.tan(35 * Math.PI / 180);
  assert.ok(Math.abs(r.detalle.sepLidar - barrido * 0.6) < 1e-6);
  assert.ok(r.detalle.sepLidar < r.detalle.sepFotos);
  assert.ok(Math.abs(r.sepLineas - r.detalle.sepLidar) < 1e-9);
});

test('LiDAR sin traslape propio (planes anteriores) usa el lateral de siempre', () => {
  const a = calcularPlan({ ...base, modo: 'lidar', traslapeLateral: 0.5 });
  const b = calcularPlan({ ...base, modo: 'lidar', traslapeLateral: 0.5, traslapeLateralLidar: 0.5 });
  assert.equal(a.sepLineas, b.sepLineas);
});

test('dron de una cámara: el traslape lateral de fotos no cambia', () => {
  const m4e = DRONES_BASE.find(d => d.id === 'm4e');
  const altura = alturaParaGsd(m4e, 2.5);
  const r = calcularPlan({ ...base, dron: m4e, modo: 'foto', altura, traslapeLateral: 0.7 });
  const huella = gsdCm(m4e, altura) * m4e.pixelesAncho / 100;
  assert.ok(Math.abs(r.sepLineas - huella * 0.3) < 1e-6);
});
