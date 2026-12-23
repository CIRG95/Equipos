// compartido/practica.js — v0.27 · «Modo práctica»: se abre con index.html?practica=1.
// Todo lo que se hace ahí vive en OTRA base de datos (sistema_practica) y en un localStorage con prefijo propio,
// así que no toca los datos reales ni la nube. Debe ser el PRIMER import del Sistema (parchea el almacenamiento al cargarse).

export const PRACTICA = typeof location !== 'undefined' && /[?&]practica(=|&|$)/.test(location.search || '');
export const NOMBRE_BD_PRACTICA = 'sistema_practica';

if (PRACTICA) {
  try {
    const P = 'practica:';
    for (const S of [Storage.prototype]) {
      const get = S.getItem, set = S.setItem, del = S.removeItem;
      S.getItem = function (k) { return get.call(this, P + k); };
      S.setItem = function (k, v) { return set.call(this, P + k, v); };
      S.removeItem = function (k) { return del.call(this, P + k); };
    }
    localStorage.setItem('sistema_bd_migrada', 'practica'); // no copiar la base anterior a esta base de práctica
  } catch (e) { console.warn('Modo práctica: no se pudo aislar el almacenamiento', e); }
}

/** Datos inventados para practicar. Se crean una sola vez (si la base de práctica está vacía). Devuelve true si sembró. */
export async function sembrarPractica({ guardarPersona, guardarProyecto, listarPersonas, Gastos, hoyISO }) {
  if ((await listarPersonas()).length) return false;
  const ana = await guardarPersona({ nombre: 'Ana Práctica', cargo: 'Topógrafa', roles: ['encargado'] });
  const rrhh = await guardarPersona({ nombre: 'Rosa Recursos', cargo: 'Recursos Humanos', roles: ['rrhh'] });
  await guardarPersona({ nombre: 'Diego Dirección', cargo: 'Gerente', roles: ['direccion'] });
  const hoy = hoyISO(), mes = hoy.slice(0, 7);
  const proy = n => guardarProyecto({ nombre: n[0], mandante: n[1], estado: 'activo', etapa: 'terreno', fechaEncargo: `${mes}-01`, encargadoId: ana.id, tiposTrabajo: [] });
  const [a, b, c] = [await proy(['Planta Solar Ejemplo', 'Energía Ejemplo S.A.']), await proy(['Línea de Metro Ejemplo', 'Metro Ejemplo']), await proy(['Minera Ejemplo VP', 'Minera Ejemplo'])];
  Gastos.fijarPersona(ana.id);
  const g = (p, dia, monto, categoria, comercio, extra = {}) => Gastos.guardarGasto({ personaId: ana.id, proyectoId: p.id, rendicionId: null, monto, categoria, fecha: `${mes}-${String(dia).padStart(2, '0')}`, comercio, nota: '', sinBoleta: true, motivoSinBoleta: 'Dato de práctica', ...extra });
  await g(a, 2, 45300, 'Combustible', 'Estación Ejemplo');
  await g(a, 3, 12800, 'Alimentación', 'Almuerzo de práctica');
  await g(a, 5, 28000, 'Alojamiento', 'Hostal Ejemplo');
  await g(b, 4, 6200, 'Peajes', 'Autopista Ejemplo');
  await g(c, 6, 31900, 'Materiales', 'Ferretería Ejemplo');
  await g(c, 7, 9990, 'Alimentación', 'Gasto personal de práctica', { personal: true });
  await Gastos.registrarDeposito({ personaId: ana.id, proyectoId: a.id, monto: 50000, fecha: `${mes}-04`, nota: 'Abono de práctica', origen: 'persona' });
  localStorage.setItem('env_persona', ana.id);
  localStorage.setItem('env_rol', 'terreno');
  return { rrhhId: rrhh.id };
}
