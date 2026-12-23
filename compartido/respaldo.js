// compartido/respaldo.js — respaldo .json de la base (todos los módulos o solo algunos prefijos).
// Al importar se mezcla por id: gana el registro con actualizadoEn más reciente. Nada se borra.

import { todos, guardarVarios, almacenesRegistrados, obtener } from './almacen.js';
import { ahoraISO, dispositivoId, hoyISO, descargar } from './util.js';
import { APPS_RESPALDO_ANTERIORES } from './nombres-anteriores.js';

export async function exportarRespaldo(prefijos = ['']) {
  const almacenes = {};
  for (const nombre of almacenesRegistrados()) {
    if (prefijos.some(p => nombre.startsWith(p))) almacenes[nombre] = await todos(nombre);
  }
  return { app: 'sistema', formato: 1, exportadoEn: ahoraISO(), dispositivoId: dispositivoId(), almacenes };
}

export async function descargarRespaldo(prefijos, nombreBase = 'respaldo') {
  const datos = await exportarRespaldo(prefijos);
  descargar(`${nombreBase}_${hoyISO()}.json`, JSON.stringify(datos, null, 2));
  return datos;
}

export async function importarRespaldo(datos) {
  if (!datos || (datos.app !== 'sistema' && !APPS_RESPALDO_ANTERIORES.includes(datos.app)) || !datos.almacenes) throw new Error('El archivo no es un respaldo válido.');
  const conocidos = new Set(almacenesRegistrados());
  const resumen = { nuevos: 0, actualizados: 0, sinCambio: 0, omitidosAlmacen: [] };
  const ops = [];
  for (const [nombre, registros] of Object.entries(datos.almacenes)) {
    if (!conocidos.has(nombre)) { resumen.omitidosAlmacen.push(nombre); continue; }
    for (const r of registros) {
      if (!r || !r.id) continue;
      const actual = await obtener(nombre, r.id);
      if (!actual) { ops.push({ almacen: nombre, registro: r }); resumen.nuevos++; }
      else if ((r.actualizadoEn || '') > (actual.actualizadoEn || '')) { ops.push({ almacen: nombre, registro: r }); resumen.actualizados++; }
      else resumen.sinCambio++;
    }
  }
  await guardarVarios(ops);
  return resumen;
}

/**
 * v0.28 · Respaldo semanal automático. Si pasaron 7 días desde el último, lo sube solo a la carpeta «Respaldos» de la nube
 * (si está conectada). Sin nube no puede guardar archivos solo: devuelve 'pendiente' y la pantalla muestra el recordatorio.
 * subir(nombre, blob) → true si lo subió. Devuelve 'al-dia' | 'subido' | 'pendiente' | 'error'.
 */
export async function respaldoSemanal({ subir, leer, escribir, hoy = hoyISO(), dias = 7, nombreBase = 'respaldo-sistema', exportar = exportarRespaldo }) {
  const ult = leer('env_respaldo', '');
  const pasados = ult ? Math.floor((new Date(hoy + 'T12:00:00') - new Date(ult + 'T12:00:00')) / 86400000) : Infinity;
  if (pasados < dias) return 'al-dia';
  try {
    const datos = await exportar(['']);
    const ok = await subir(`${nombreBase}_${hoy}.json`, new Blob([JSON.stringify(datos)], { type: 'application/json' }));
    if (!ok) return 'pendiente';
    escribir('env_respaldo', hoy); escribir('env_respaldo_nube', hoy);
    return 'subido';
  } catch (e) { console.warn('Respaldo semanal', e); return 'error'; }
}
