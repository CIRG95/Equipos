// app/nuevo.js — v0.27 · Botón «+ Nuevo» de la barra superior: lo que cada rol puede crear, en un solo lugar.
// Solo arma la lista y la dibuja; cada opción es un enlace a la pantalla que ya existe (nada se guarda aquí).

const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICO = {
  gasto: ic('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'),
  abono: ic('<path d="M12 4v12M7 11l5 5 5-5"/><path d="M5 20h14"/>'),
  proyecto: ic('<path d="M3 7h6l2 2h10v10H3z"/><path d="M12 12v4M10 14h4"/>'),
  persona: ic('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M19 8v6M16 11h6"/>'),
};

/** Opciones para un rol. proyectoId: el proyecto filtrado (si hay), para abrir el gasto ya en ese proyecto. */
export function opcionesNuevo(rol, proyectoId = null) {
  const op = [];
  if (rol === 'terreno' || rol === 'rrhh') op.push({ href: `#/gastos/nuevo${proyectoId ? '/' + proyectoId : ''}`, texto: 'Gasto con boleta', ayuda: 'Foto de la boleta y monto', icono: ICO.gasto });
  if (rol === 'terreno' || rol === 'rrhh') op.push({ href: '#/gastos/mes', texto: 'Abono (me depositaron plata)', ayuda: 'Se anota en el resumen del mes', icono: ICO.abono });
  if (rol === 'terreno') op.push({ href: '#/proyecto-tecnico/nuevo', texto: 'Proyecto técnico', ayuda: 'Lo técnico de un trabajo', icono: ICO.proyecto });
  if (rol === 'direccion') op.push({ href: '#/encargo/nuevo', texto: 'Proyecto (encargo)', ayuda: 'Ficha del encargo del mandante', icono: ICO.proyecto });
  if (rol === 'rrhh' || rol === 'direccion') op.push({ href: '#/personal', texto: 'Persona', ayuda: 'Se agrega desde Dotación', icono: ICO.persona });
  return op;
}

export function htmlNuevo(opciones) {
  return opciones.map(o => `<a role="menuitem" class="sis-nuevo-op" href="${o.href}">${o.icono}<span><b>${o.texto}</b><small>${o.ayuda}</small></span></a>`).join('');
}
