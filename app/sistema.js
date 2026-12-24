// app/sistema.js — envoltorio GLOBAL del Sistema de trabajo (Sistema v0.1).
// Reemplaza al envoltorio de prueba de Equipos: menú por rol, persona, modo teléfono/PC, nube,
// y monta cada módulo en el contenedor por su puerta de entrada.
// Se empaqueta con esbuild en sistema-app.js (script clásico), igual que equipos-app.js.

import { PRACTICA, sembrarPractica } from '../compartido/practica.js'; // primero: aísla el almacenamiento en el modo práctica
import { listarPersonas, guardarPersona, guardarProyecto } from '../compartido/catalogos.js';
import { leerTexto as leer, escribirTexto as escribir, hoyISO } from '../compartido/util.js';
import * as GastosDatos from '../modulos/gastos/datos.js';
import * as Equipos from '../modulos/equipos/equipos.js';
import * as Vuelos from '../modulos/vuelos/vuelos.js';
import * as Seguimiento from '../modulos/seguimiento/seguimiento.js';
import * as Monografias from '../modulos/monografias/monografias.js';
import * as Gastos from '../modulos/gastos/gastos.js';
import * as Administracion from '../modulos/administracion/administracion.js';
import * as Planificacion from '../modulos/planificacion/planificacion.js';
import { iniciarBuscador } from './buscador.js';
import { opcionesNuevo, htmlNuevo } from './nuevo.js';
import { listarProyectos } from '../compartido/catalogos.js';
import { manejarAyuda, vigilarErrores } from './puesta-en-marcha.js';
import { iniciarPanelNube } from './nube-panel.js';
import { subirRespaldo } from '../compartido/nube.js';
import { respaldoSemanal } from '../compartido/respaldo.js';
import { VISTAS, AL_PINTAR, manejarEnvio, manejarClic, manejarCambio, avisosPara, marcarAvisoVisto } from './vistas.js';
import { ROLES, textosTipos } from './catalogo.js';
import { VERSION_SISTEMA, MODULOS_INCLUIDOS } from './version.js';
import { aplicarTema, fijarTema, escucharCambiosDelEquipo, NOMBRE_TEMA } from './tema.js';
import { revisarInstalacion, mostrarAvisoInstalacion } from './revision.js';

window.ModuloEquipos = Equipos; // puerta de entrada para scripts clásicos (Terreno, más adelante)

const $ = id => document.getElementById(id);
const selRol = $('sis-rol');
const selPersona = $('sis-persona');
const contenedor = $('sis-contenido');
const menu = $('sis-menu');
let montado = null;          // módulo montado ({ desmontar, refrescar }) o null si es una pantalla del Sistema
let rutaActual = '';
let timerAviso = null;
const estado = { verCerrados: false, vincular: null }; // estado de pantallas del Sistema
let buscador = { alNavegar() {} };
let seccionActual = 'inicio';
let ultimaPantalla = '';


// ── Modo de la pantalla (misma regla que Terreno y Equipos; comparte la preferencia env_modo) ──
const MODOS = ['auto', 'telefono', 'pc'];
const NOMBRE_MODO = { auto: 'automático', telefono: 'teléfono', pc: 'computador' };
function modoApp() {
  const p = leer('env_modo', 'auto');
  if (p !== 'auto') return p;
  try { return matchMedia('(min-width: 900px) and (pointer: fine)').matches ? 'pc' : 'telefono'; } catch { return 'telefono'; }
}
function aplicarModo() { document.body.dataset.modo = modoApp(); }
// v0.16: el modo se elige en Configuración (botón de engranaje), ya no con un botón del encabezado.
function fijarModo(m) {
  if (!MODOS.includes(m)) return;
  escribir('env_modo', m);
  aplicarModo();
  avisar(`Modo ${NOMBRE_MODO[m]}`);
}
addEventListener('resize', aplicarModo);

// ── Tema claro / oscuro / automático (v0.24): se elige en Configuración › Apariencia ──
function elegirTema(t) { if (fijarTema(t)) avisar(`Tema ${NOMBRE_TEMA[t].toLowerCase()}`); }
aplicarTema(); escucharCambiosDelEquipo();

function avisar(texto) {
  const el = $('sis-aviso');
  el.textContent = texto;
  el.hidden = false;
  clearTimeout(timerAviso);
  timerAviso = setTimeout(() => { el.hidden = true; }, 3000);
}

// ── Menú por rol ──
const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONOS_MENU = {
  inicio: ic('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>'),
  proyectos: ic('<path d="M3 7h6l2 2h10v10H3z"/>'),
  equipos: ic('<path d="M12 3v11"/><path d="M5 21l7-7 7 7"/><circle cx="12" cy="3" r="1.5"/>'),
  vuelos: ic('<path d="M12 9v6M9 12h6"/><circle cx="5" cy="5" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M7 7l3 3M17 7l-3 3M7 17l3-3M17 17l-3-3"/>'),
  seguimiento: ic('<path d="M4 18h4V9H4zM10 18h4V5h-4zM16 18h4v-6h-4z"/><path d="M3 21h18"/>'),
  monografias: ic('<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><circle cx="12" cy="13" r="2.5"/><path d="M12 10.5V9M12 17v-1.5"/>'),
  gastos: ic('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'),
  terreno: ic('<path d="M4 20l5-14 5 9 3-5 3 10z"/>'),
  herramientas: ic('<path d="M14.7 6.3a4 4 0 00-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 005.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>'),
  planificacion: ic('<circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><circle cx="12" cy="5" r="2.5"/><path d="M6.5 16 10.8 7.2M13.2 7.2 17.5 16M7.5 18h9"/>'),
  administracion: ic('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 12h18"/>'),
  comercial: ic('<path d="M4 19V5M4 19h16M8 15l4-4 3 3 5-6"/>'),
  conocimiento: ic('<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 21V5M9 7h6M9 11h6"/>'),
  personal: ic('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14.8c1.9.8 3.1 2.6 3.5 5.2"/>'),
  mas: ic('<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'),
};
// v0.11: Inicio · Proyectos (Activos, Calendario, Entregas, Registro) · Vuelos · Equipos (Equipos, Catálogo de sensores) ·
// Herramientas (Monografías, Limpieza de KMZ, Pronóstico rápido). Seguimiento pasa a «Proyectos › Entregas».
// v0.15: Planificación (redes y marcas de vuelo), Administración (RRHH y flota), Comercial (Dirección) y Conocimiento.
const TODOS = ['terreno', 'rrhh', 'direccion'];
const GESTION = ['rrhh', 'direccion']; // Recursos Humanos y Jefatura
// Pantallas sin pestaña propia en el menú (se abren desde el encabezado).
const FUERA_DE_MENU = { configuracion: { ruta: 'configuracion', texto: 'Configuración', roles: TODOS }, quien: { ruta: 'quien', texto: '¿Quién eres?', roles: TODOS } };
// v0.27: cada sección tiene un grupo para la barra lateral del computador (Trabajo · Recursos · Finanzas). El orden de esta lista es el del teléfono
// (las primeras cuatro van abajo, el resto en «Más»); en el computador el grupo manda. Monografías sale de Herramientas y pasa a Trabajo.
const GRUPOS = ['', 'Trabajo', 'Recursos', 'Finanzas'];
const MENU = [
  { ruta: 'inicio', texto: 'Inicio', roles: TODOS, tambien: ['avisos'], grupo: '' },
  // v0.18: Planificación y Vuelos viven dentro del proyecto (pestaña Planificación); la lista de vuelos está en Proyectos › Vuelos.
  { ruta: 'proyectos', texto: 'Proyectos', roles: TODOS, tambien: ['proyecto', 'encargo', 'proyecto-tecnico', 'seguimiento', 'seguridad', 'planificacion', 'vuelos'], grupo: 'Trabajo' },
  { ruta: 'gastos', texto: 'Gastos', roles: ['terreno', 'rrhh'], grupo: 'Finanzas' },
  { ruta: 'equipos', texto: 'Equipos', roles: TODOS, tambien: ['sensores'], grupo: 'Recursos' },
  { ruta: 'personal', texto: 'Personas', roles: TODOS, grupo: 'Recursos' },
  { ruta: 'monografias', texto: 'Monografías', roles: ['terreno'], grupo: 'Trabajo' },
  { ruta: 'herramientas', texto: 'Herramientas', roles: ['terreno'], grupo: 'Trabajo' },
  { ruta: 'administracion', texto: 'Administración', roles: ['rrhh', 'direccion'], grupo: 'Finanzas' },
  { ruta: 'comercial', texto: 'Comercial', roles: ['direccion'], grupo: 'Finanzas' },
  { ruta: 'conocimiento', texto: 'Conocimiento', roles: TODOS, grupo: 'Recursos' },
];
// Sub-pestañas de cada sección: [enlace, texto, ¿activa?(ruta)]
const SUBNAV = {
  proyectos: [
    ['#/proyectos', 'Activos', r => ['proyectos', 'proyecto', 'encargo', 'proyecto-tecnico', 'planificacion'].includes(r.base) && !['calendario', 'registro'].includes(r.arg)],
    ['#/proyectos/calendario', 'Calendario', r => r.base === 'proyectos' && r.arg === 'calendario'],
    ['#/vuelos', 'Vuelos', r => r.base === 'vuelos'],
    ['#/seguimiento', 'Entregas', r => r.base === 'seguimiento'],
    ['#/proyectos/registro', 'Registro por mandante', r => r.base === 'proyectos' && r.arg === 'registro'],
  ],
  equipos: [
    ['#/equipos', 'Equipos', r => r.base === 'equipos'],
    ['#/sensores', 'Catálogo de sensores', r => r.base === 'sensores'],
  ],
  // v0.16 · Personas es la gestión de personal: Recursos Humanos y Jefatura ven todo; terreno, la habilitación y sus vacaciones.
  personal: [
    ['#/personal', 'Dotación', r => !['distribucion', 'vacaciones', 'carpetas', 'carpeta', 'carpeta-proyecto', 'licitaciones', 'licitacion'].includes(r.arg), GESTION],
    ['#/personal', 'Habilitación', r => r.arg !== 'vacaciones', ['terreno']],
    ['#/personal/distribucion', 'Distribución en proyectos', r => r.arg === 'distribucion', GESTION],
    ['#/personal/vacaciones', 'Vacaciones y ausencias', r => r.arg === 'vacaciones', GESTION],
    ['#/personal/vacaciones', 'Mis vacaciones', r => r.arg === 'vacaciones', ['terreno']],
    ['#/personal/carpetas', 'Carpetas de arranque', r => ['carpetas', 'carpeta', 'carpeta-proyecto', 'licitaciones', 'licitacion'].includes(r.arg), GESTION],
  ],
  gastos: [
    ['#/gastos', 'Mis gastos', r => r.base === 'gastos' && !['mes', 'rendicion', 'proyecto'].includes(r.arg), ['terreno']],
    ['#/gastos', 'Rendiciones', r => r.base === 'gastos' && r.arg !== 'mes', ['rrhh']],
    ['#/gastos/mes', 'Resumen del mes', r => r.base === 'gastos' && r.arg === 'mes'],
  ],
  herramientas: [
    ['#/herramientas/vuelo-rapido', 'Vuelo rápido', r => r.base === 'herramientas' && r.arg === 'vuelo-rapido', ['terreno']],
    ['#/herramientas/kml', 'Limpieza de KMZ', r => r.base === 'herramientas' && r.arg === 'kml'],
    ['#/herramientas/pronostico', 'Pronóstico rápido', r => r.base === 'herramientas' && r.arg === 'pronostico'],
  ],
};
function htmlSubnav(item, ruta) {
  const subs = (SUBNAV[item.ruta] || []).filter(x => !x[3] || x[3].includes(selRol.value));
  if (!subs.length) return '';
  return `<nav class="sis-subnav" aria-label="${item.texto}">${subs.map(([href, t, act]) => `<a href="${href}" class="${act(ruta) ? 'activo' : ''}"${act(ruta) ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
}
const CABEN_ABAJO = 5; // en el teléfono, si hay más secciones, las últimas van en «Más»

let insignias = {}; // ruta → cantidad de pendientes (se llena en pintarAvisos)
function pintarMenu(base) {
  const items = MENU.filter(m => m.roles.includes(selRol.value));
  const orden = new Map();
  items.forEach((m, i) => orden.set(m, GRUPOS.indexOf(m.grupo || '') * 100 + i * 2 + 1));
  const enlace = m => {
    const activo = m.ruta === base || (m.tambien || []).includes(base);
    const n = insignias[m.ruta] || 0;
    return `<a href="#/${m.ruta}" data-ruta="${m.ruta}" style="--o:${orden.get(m)}" class="sis-menu-item${activo ? ' activo' : ''}${m.pronto ? ' pronto' : ''}"${activo ? ' aria-current="page"' : ''} title="${m.texto}">${ICONOS_MENU[m.ruta] || ''}<span>${m.texto}</span>${m.pronto ? '<small>pronto</small>' : ''}<i class="sis-insignia" data-n="${n}"${n ? '' : ' hidden'}>${n > 9 ? '9+' : n}</i></a>`;
  };
  const principales = items.length > CABEN_ABAJO ? items.slice(0, CABEN_ABAJO - 1) : items;
  const extra = items.slice(principales.length);
  const extraActivo = extra.some(m => m.ruta === base || (m.tambien || []).includes(base));
  // Títulos de grupo: solo se ven en la barra lateral del computador (en el teléfono se ocultan).
  const titulos = GRUPOS.filter(g => g && items.some(m => m.grupo === g))
    .map(g => `<span class="sis-menu-grupo" style="--o:${GRUPOS.indexOf(g) * 100}" aria-hidden="true">${g}</span>`).join('');
  menu.classList.remove('abierto');
  menu.innerHTML = titulos + principales.map(enlace).join('') +
    (extra.length ? `<div class="sis-menu-extra" id="sis-menu-extra">${extra.map(enlace).join('')}</div>
      <button type="button" class="sis-menu-mas${extraActivo ? ' activo' : ''}" aria-expanded="false" aria-controls="sis-menu-extra">${ICONOS_MENU.mas}<span>Más</span></button>` : '');
}

// ── Persona y rol ──
async function pintarYo() {
  const b = $('sis-yo');
  if (!b) return;
  const id = selPersona.value;
  const op = id ? [...selPersona.options].find(o => o.value === id) : null;
  b.innerHTML = op ? `<b>${op.textContent.split(' ').slice(0, 2).join(' ').replace(/</g, '&lt;')}</b><small>${ROLES[selRol.value] || ''}</small>` : '<b>¿Quién eres?</b><small>Toca para elegir</small>';
  b.title = op ? 'Cambiar de persona' : 'Elegir quién eres';
  const l = $('sis-yo-lat'); // tarjeta de la barra lateral (computador)
  if (l) {
    const nombre = op ? op.textContent.split(' ').slice(0, 2).join(' ').replace(/</g, '&lt;') : '¿Quién eres?';
    l.innerHTML = `<i class="sis-yo-ini">${op ? (op.textContent.trim()[0] || '?').toUpperCase().replace(/</g, '') : '?'}</i><span><b>${nombre}</b><small>${op ? ROLES[selRol.value] || '' : 'Toca para elegir'}</small></span>`;
    l.title = b.title;
  }
}
async function cargarPersonas(seleccionar) {
  const personas = await listarPersonas();
  selPersona.innerHTML = '<option value="">Sin persona</option>' +
    personas.map(p => `<option value="${p.id}">${p.nombre.replace(/</g, '&lt;')}</option>`).join('');
  selPersona.value = seleccionar && personas.some(p => p.id === seleccionar) ? seleccionar : '';
  pintarYo();
}

// ── Marca de la empresa (nombre y color). Por ahora por equipo, en localStorage. ──
const MARCA_DEFECTO = { nombre: 'Mi empresa', color: '#1D5C63' };
function leerMarca() {
  try { return { ...MARCA_DEFECTO, ...JSON.parse(leer('env_marca', '{}')) }; } catch { return { ...MARCA_DEFECTO }; }
}
function aplicarMarca() {
  const m = leerMarca();
  document.documentElement.style.setProperty('--marca', m.color);
  document.querySelectorAll('.sis-marca b, .sis-lat-marca b').forEach(b => { b.textContent = m.nombre; });
  document.querySelectorAll('.sis-logo').forEach(l => { l.textContent = (m.nombre.trim()[0] || 'S').toUpperCase(); });
}

/** La marca guardada en la nube (admin_config) manda sobre la de este equipo: así todos ven el mismo nombre y color. */
async function traerMarca() {
  try {
    const m = (await Administracion.datos()).config.marca;
    if (m && m.nombre && (m.nombre !== leerMarca().nombre || m.color !== leerMarca().color)) { escribir('env_marca', JSON.stringify({ nombre: m.nombre, color: m.color })); aplicarMarca(); }
  } catch (e) { console.warn(e); }
}

const ctx = () => ({
  marca: leerMarca(),
  cambiarMarca: async m => { escribir('env_marca', JSON.stringify(m)); aplicarMarca(); document.title = `${m.nombre} · Sistema v${VERSION_SISTEMA}`; await Administracion.guardarMarca(m).catch(e => console.warn(e)); },
  fijarModo,
  elegirTema,
  abrirNube: () => $('sis-nube').click(),
  nombreRol: ROLES[selRol.value],
  nombrePersona: (selPersona.selectedOptions[0] && selPersona.value ? selPersona.selectedOptions[0].textContent : ''),
  rol: selRol.value,
  personaId: selPersona.value || null,
  proyectoFiltro: proyectoFiltro(),
  estado,
  avisar,
  ir: r => { if (location.hash === r) mostrar(); else location.hash = r; },
  repintar: () => { rutaActual = ''; return mostrar(); },
  usarPersona: async id => { escribir('env_persona', id); await cargarPersonas(id); },
  // v0.19: elegir quién eres fija la persona y su rol (desde la ficha); «ver como» cambia solo el rol (pruebas)
  serPersona: async (id, rol) => { escribir('env_persona', id); if (rol && ROLES[rol]) { escribir('env_rol', rol); selRol.value = rol; } await cargarPersonas(id); pintarYo(); pintarNuevo(); },
  cambiarRol: rol => { if (!ROLES[rol]) return; escribir('env_rol', rol); selRol.value = rol; rutaActual = ''; pintarYo(); pintarNuevo(); },
  recargarPersonas: () => cargarPersonas(selPersona.value),
  textosTipos,
});

// ── v0.27 · Filtro global de proyecto (barra superior): «Todos los proyectos» o uno; se recuerda en este equipo ──
function proyectoFiltro() { return leer('env_proyecto', '') || null; }
async function pintarSelectorProyecto() {
  const caja = $('sis-proyecto-caja'), sel = $('sis-proyecto');
  if (!caja || !sel) return;
  let lista = [];
  try { lista = (await listarProyectos({ incluirOficina: false })).filter(p => p.estado !== 'cerrado'); } catch (e) { console.warn(e); }
  lista.sort((a, b) => (a.nombre || '').localeCompare(b.nombre || '', 'es'));
  let actual = proyectoFiltro();
  if (actual && !lista.some(p => p.id === actual)) { escribir('env_proyecto', ''); actual = null; } // el proyecto ya no existe o se cerró
  sel.innerHTML = '<option value="">Todos los proyectos</option>' + lista.map(p => `<option value="${p.id}">${String(p.nombre || 'Sin nombre').replace(/</g, '&lt;')}</option>`).join('');
  sel.value = actual || '';
  caja.hidden = lista.length < 2 && !actual; // con un solo proyecto no hay nada que filtrar
  caja.classList.toggle('con-filtro', !!actual);
  $('sis-proyecto-x').hidden = !actual;
  document.body.classList.toggle('con-filtro-proyecto', !!actual);
}
function elegirProyecto(id) {
  escribir('env_proyecto', id || '');
  pintarSelectorProyecto();
  pintarNuevo();
  rutaActual = ''; mostrar();
}
function pintarNuevo() {
  const m = $('sis-nuevo-menu'), op = opcionesNuevo(selRol.value, proyectoFiltro());
  $('sis-nuevo-btn').closest('.sis-nuevo-caja').hidden = !op.length;
  m.innerHTML = htmlNuevo(op);
}
function cerrarNuevo() { const m = $('sis-nuevo-menu'); if (m) m.hidden = true; $('sis-nuevo-btn').setAttribute('aria-expanded', 'false'); }

// ── Barra lateral plegable (computador) ──
function aplicarPlegado() {
  const min = leer('env_lateral', '') === 'min';
  document.body.dataset.lateral = min ? 'min' : 'abierto';
  const b = $('sis-plegar');
  b.setAttribute('aria-pressed', String(min)); b.setAttribute('aria-label', min ? 'Abrir el menú' : 'Plegar el menú'); b.title = b.getAttribute('aria-label');
  b.querySelector('span').textContent = min ? 'Abrir' : 'Plegar';
}

// ── Rutas: #/inicio, #/proyectos, #/proyecto/<id>, #/encargo/<id|nuevo>, #/equipos[/<equipoId>], #/personal…, #/gastos, #/configuracion ──
function leerRuta() {
  const qr = location.hash.match(/^#equipo=([\w-]+)/); // enlace de la etiqueta QR de Equipos
  if (qr) { history.replaceState(null, '', `#/equipos/${qr[1]}`); }
  const partes = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  return { base: partes[0] || 'inicio', arg: partes[1] || null };
}

// ── Campanita: avisos de equipos (problemas reportados desde terreno) y de rendiciones de gastos (v0.13) ──
async function pintarAvisos() {
  const b = $('sis-avisos');
  if (!b) return;
  try {
    const { nuevos, lista, gastos, vistos } = await avisosPara(ctx());
    // v0.27: puntito con la cantidad de pendientes en el menú (lo mismo que cuenta la campana, repartido por sección).
    insignias = { gastos: gastos.filter(a => !vistos.has(a.id)).length, equipos: lista.filter(a => !vistos.has(a.id)).length };
    menu.querySelectorAll('.sis-insignia').forEach(i => {
      const n = insignias[i.closest('a').dataset.ruta] || 0;
      i.hidden = !n; i.dataset.n = n; i.textContent = n > 9 ? '9+' : n;
    });
    b.hidden = !lista.length && !gastos.length && selRol.value !== 'rrhh';
    b.querySelector('b').textContent = nuevos || '';
    b.classList.toggle('con-nuevos', nuevos > 0);
    b.setAttribute('aria-label', nuevos ? `${nuevos} aviso${nuevos > 1 ? 's' : ''} nuevo${nuevos > 1 ? 's' : ''}` : 'Avisos');
  } catch (e) { console.warn(e); }
}

async function mostrar() {
  const { base, arg } = leerRuta();
  // Rutas anteriores a la v0.16 (marcadores y enlaces guardados): Personas y el formulario antiguo de proyecto.
  if (base === 'personas') { location.replace('#/personal'); return; }
  if (base === 'proyecto-editar') { location.replace(`#/encargo/${arg || 'nuevo'}`); return; }
  // v0.17: el encargado de terreno no usa el asistente de Jefatura; crea o ajusta lo técnico en su propio formulario.
  if (base === 'encargo' && selRol.value === 'terreno') { location.replace(`#/proyecto-tecnico/${arg || 'nuevo'}`); return; }
  if (base === 'proyecto-tecnico' && selRol.value !== 'terreno') { location.replace(`#/encargo/${arg || 'nuevo'}`); return; }
  // v0.18: la lista de Planificación se reemplazó por la pestaña Planificación de cada proyecto (los marcadores antiguos llegan solos).
  if (base === 'planificacion' && !arg) { location.replace('#/proyectos'); return; }
  if (base === 'planificacion' && arg === 'proyecto') { const pid = location.hash.split('/')[3]; location.replace(pid ? `#/proyecto/${pid}/planificacion` : '#/proyectos'); return; }
  const item = MENU.find(m => m.ruta === base || (m.tambien || []).includes(base)) || FUERA_DE_MENU[base];
  if (!item || !item.roles.includes(selRol.value)) { location.hash = '#/inicio'; return; }
  if (base === 'herramientas' && !arg) { location.hash = '#/herramientas/vuelo-rapido'; return; }
  pintarMenu(base);
  pintarAvisos();
  $('sis-config').classList.toggle('activo', base === 'configuracion');
  seccionActual = item.ruta;
  buscador.alNavegar();
  const clave = `${base}/${arg || ''}/${selRol.value}/${selPersona.value}`;
  const subnav = htmlSubnav(item, { base, arg });
  // Módulos: la sub-barra de la sección va arriba y el módulo se monta debajo.
  const lugarModulo = () => {
    desmontar();
    ultimaPantalla = '';
    contenedor.innerHTML = `${subnav}<div class="sis-modulo"></div>`;
    contenedor.dataset.vista = 'modulo';
    return contenedor.querySelector('.sis-modulo');
  };

  if (base === 'herramientas' || base === 'sensores') {
    // Herramientas que viven en el módulo Vuelos: Vuelo rápido (v0.18, vuelos sin proyecto), Limpieza de KMZ, Pronóstico rápido y Catálogo de sensores (Drones).
    const tab = base === 'sensores' ? 'drones' : arg === 'kml' ? 'kml' : arg === 'vuelo-rapido' ? 'sueltos' : 'rapido';
    montado = Vuelos.montar(lugarModulo(), { rol: selRol.value, personaId: selPersona.value || null, tab });
    rutaActual = clave;
    window.scrollTo(0, 0);
    return;
  }

  if (base === 'vuelos') {
    // #/vuelos · #/vuelos/plan/<id> · #/vuelos/proyecto/<proyectoId>
    const partes = location.hash.replace(/^#\/?/, '').split('/');
    montado = Vuelos.montar(lugarModulo(), {
      rol: selRol.value, personaId: selPersona.value || null,
      planId: partes[1] === 'plan' ? partes[2] : null, proyectoId: partes[1] === 'proyecto' ? partes[2] : (partes[1] ? null : proyectoFiltro()),
    });
    rutaActual = clave;
    window.scrollTo(0, 0);
    return;
  }

  if (base === 'seguimiento') {
    // #/seguimiento · #/seguimiento/<proyectoId>[/marcar|/config]
    const partes = location.hash.replace(/^#\/?/, '').split('/');
    montado = Seguimiento.montar(lugarModulo(), { rol: selRol.value, personaId: selPersona.value || null, proyectoId: partes[1] || proyectoFiltro(), tab: partes[2] || null });
    rutaActual = clave;
    window.scrollTo(0, 0);
    return;
  }

  if (base === 'monografias') {
    // #/monografias · #/monografias/<proyectoId> · #/monografias/<proyectoId>/comun|revisar · #/monografias/<proyectoId>/<monografiaId>[/ubicacion]
    const partes = location.hash.replace(/^#\/?/, '').split('/');
    montado = Monografias.montar(lugarModulo(), { rol: selRol.value, personaId: selPersona.value || null, proyectoId: partes[1] || null, monografiaId: partes[2] || null, paso: partes[3] || null });
    rutaActual = clave;
    window.scrollTo(0, 0);
    return;
  }

  if (base === 'gastos') {
    // #/gastos · #/gastos/proyecto/<id> · #/gastos/nuevo[/<proyectoId>] · #/gastos/gasto/<id> · #/gastos/rendicion/<id>
    const partes = location.hash.replace(/^#\/?/, '').split('/');
    montado = Gastos.montar(lugarModulo(), {
      rol: selRol.value, personaId: selPersona.value || null, vista: partes[1] || null, id: partes[2] || null, proyectoFiltro: proyectoFiltro(),
      marcarVisto: id => { if (marcarAvisoVisto(ctx(), id)) pintarAvisos(); },
    });
    rutaActual = clave;
    window.scrollTo(0, 0);
    return;
  }

  if (base === 'planificacion') {
    // #/planificacion · #/planificacion/proyecto/<id> · #/planificacion/red/<id> · #/planificacion/marcas/<id>
    const partes = location.hash.replace(/^#\/?/, '').split('/');
    montado = Planificacion.montar(lugarModulo(), { rol: selRol.value, personaId: selPersona.value || null, vista: partes[1] || null, id: partes[2] || null, avisar });
    rutaActual = clave;
    window.scrollTo(0, 0);
    return;
  }

  if (['personal', 'administracion', 'comercial', 'conocimiento', 'seguridad'].includes(base)) {
    // v0.15 · Módulo Administración: #/personal… · #/administracion… · #/comercial… · #/conocimiento… · #/seguridad/<proyectoId>
    const partes = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const c = ctx();
    montado = Administracion.montar(lugarModulo(), {
      ...c, seccion: base, ruta: partes.slice(1), recargarPersonas: () => cargarPersonas(selPersona.value),
      equipos: () => Equipos.listarEquiposConEstado(), gastos: id => Gastos.resumenDeProyecto(id), reportarEquipo: d => Equipos.reportarProblema(d),
    });
    rutaActual = clave;
    window.scrollTo(0, 0);
    return;
  }

  if (base === 'equipos') {
    // El módulo trae su propia sub-barra de pestañas. Se vuelve a montar al cambiar de equipo, rol o persona.
    montado = Equipos.montar(lugarModulo(), { rol: selRol.value, personaId: selPersona.value || null, equipoInicial: arg });
    rutaActual = clave;
    window.scrollTo(0, 0);
    return;
  }

  desmontar();
  // Solo se vuelve arriba al cambiar de pantalla; una acción dentro de la misma (marcar, agregar) conserva la posición.
  const yAntes = window.scrollY; // se lee antes de cargar: mientras se cargan los datos, el navegador puede mover la página
  const cambioDePantalla = ultimaPantalla !== `${base}/${arg || ''}`;
  ultimaPantalla = `${base}/${arg || ''}`;
  rutaActual = clave;
  contenedor.dataset.vista = 'sistema';
  if (cambioDePantalla) window.scrollTo(0, 0);
  try {
    let html;
    if (base === 'proyecto') html = await VISTAS.proyecto(ctx(), arg);
    else if (base === 'encargo') html = await VISTAS.encargo(ctx(), arg || 'nuevo');
    else if (base === 'proyecto-tecnico') html = await VISTAS.proyectoTecnico(ctx(), arg || 'nuevo');
    else if (base === 'proyectos') html = await VISTAS.proyectos(ctx(), arg);
    else html = await VISTAS[base](ctx());
    if (rutaActual !== clave) return; // el usuario ya se fue a otra pantalla
    // No se repinta sobre un formulario a medio llenar (p. ej. al llegar datos de la nube mientras se arma un encargo).
    const y = cambioDePantalla ? 0 : yAntes;
    contenedor.innerHTML = `${subnav}<div class="sis-vista">${html}</div>`;
    if (AL_PINTAR[base]) AL_PINTAR[base](contenedor, ctx());
    if (!cambioDePantalla) window.scrollTo(0, y);
  } catch (err) {
    console.error(err);
    contenedor.innerHTML = `<div class="sis-error"><b>Algo falló al cargar.</b><br>${String(err.message || err).replace(/</g, '&lt;')}</div>`;
  }
}

function desmontar() {
  if (montado) { try { montado.desmontar(); } catch (e) { console.warn(e); } montado = null; }
}

// Eventos de las pantallas del Sistema (los del módulo los maneja el módulo).
contenedor.addEventListener('submit', async ev => {
  if (contenedor.dataset.vista !== 'sistema') return;
  const form = ev.target.closest('form[data-form]');
  if (!form) return;
  ev.preventDefault();
  try { if (await manejarEnvio(form, ctx())) { rutaActual = ''; await mostrar(); } }
  catch (e) { console.error(e); avisar(`No se pudo guardar: ${e.message}`); }
});
contenedor.addEventListener('click', async ev => {
  if (contenedor.dataset.vista !== 'sistema') return;
  const b = ev.target.closest('button[data-accion]');
  if (!b) return;
  try {
    const ay = await manejarAyuda(b, ctx()); // v0.27: puesta en marcha, ayuda y respaldo
    if (ay !== null) { if (ay) { rutaActual = ''; await mostrar(); } return; }
    if (await manejarClic(b, ctx())) { rutaActual = ''; await mostrar(); }
  }
  catch (e) { console.error(e); avisar(e.message); }
});
contenedor.addEventListener('change', async ev => {
  if (contenedor.dataset.vista !== 'sistema') return;
  const i = ev.target.closest('input[data-accion], select[data-accion]');
  if (i && await manejarCambio(i, ctx())) { rutaActual = ''; await mostrar(); }
});

async function arrancar() {
  vigilarErrores();
  if (PRACTICA) { // v0.27 · modo práctica: base aparte, sin nube, con datos inventados
    document.body.classList.add('modo-practica');
    $('sis-nube').hidden = true;
    const b = document.createElement('div');
    b.className = 'sis-practica'; b.setAttribute('role', 'status');
    b.innerHTML = `<b>Modo práctica</b><span>Datos inventados. Nada de lo que hagas aquí se guarda en la nube ni toca tus datos reales.</span><a href="${location.pathname}#/inicio">Salir</a>`;
    document.body.prepend(b);
    try { GastosDatos.iniciarDatos({ personaId: null }); await sembrarPractica({ guardarPersona, guardarProyecto, listarPersonas, Gastos: GastosDatos, hoyISO }); } catch (e) { console.warn('No se pudo preparar el modo práctica', e); }
  }
  aplicarModo();
  aplicarMarca();
  document.querySelectorAll('.sis-version').forEach(v => { v.textContent = `v${VERSION_SISTEMA}`; v.title = `Sistema v${VERSION_SISTEMA} = ${MODULOS_INCLUIDOS}`; });
  document.title = `${PRACTICA ? 'PRÁCTICA · ' : ''}${leerMarca().nombre} · Sistema v${VERSION_SISTEMA}`;
  selRol.innerHTML = Object.entries(ROLES).map(([k, t]) => `<option value="${k}">${t}</option>`).join('');
  selRol.value = ROLES[leer('env_rol', 'terreno')] ? leer('env_rol', 'terreno') : 'terreno';
  await cargarPersonas(leer('env_persona', ''));
  Equipos.iniciar({ personaId: selPersona.value || null });
  Vuelos.iniciar({ personaId: selPersona.value || null });
  Seguimiento.iniciar({ personaId: selPersona.value || null });
  Monografias.iniciar({ personaId: selPersona.value || null });
  Gastos.iniciar({ personaId: selPersona.value || null });
  Administracion.iniciar({ personaId: selPersona.value || null });
  Planificacion.iniciar({ personaId: selPersona.value || null });
  aplicarPlegado();
  await pintarSelectorProyecto();
  pintarNuevo();
  $('sis-plegar').addEventListener('click', () => { escribir('env_lateral', leer('env_lateral', '') === 'min' ? '' : 'min'); aplicarPlegado(); });
  $('sis-proyecto').addEventListener('change', ev => elegirProyecto(ev.target.value));
  $('sis-proyecto-x').addEventListener('click', () => elegirProyecto(''));
  $('sis-nuevo-btn').addEventListener('click', ev => { ev.stopPropagation(); const m = $('sis-nuevo-menu'); m.hidden = !m.hidden; $('sis-nuevo-btn').setAttribute('aria-expanded', String(!m.hidden)); });
  $('sis-nuevo-menu').addEventListener('click', cerrarNuevo);
  document.addEventListener('click', ev => { if (!ev.target.closest('.sis-nuevo-caja')) cerrarNuevo(); });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape') cerrarNuevo(); });
  buscador = iniciarBuscador({ panel: $('sis-busqueda'), boton: $('sis-buscar-btn'), rol: () => selRol.value, seccion: () => seccionActual });

  selRol.addEventListener('change', () => { escribir('env_rol', selRol.value); rutaActual = ''; pintarYo(); pintarNuevo(); mostrar(); });
  selPersona.addEventListener('change', () => { escribir('env_persona', selPersona.value); rutaActual = ''; mostrar(); });
  addEventListener('hashchange', mostrar);
  document.addEventListener('click', ev => { if (!ev.target.closest('#sis-menu')) menu.classList.remove('abierto'); });
  // Tocar la sección en la que ya se está vuelve a su pantalla inicial (p. ej. de la ficha de un equipo a la lista).
  menu.addEventListener('click', ev => {
    const mas = ev.target.closest('.sis-menu-mas');
    if (mas) { const abierto = menu.classList.toggle('abierto'); mas.setAttribute('aria-expanded', String(abierto)); return; }
    const a = ev.target.closest('a[href]');
    if (a && a.getAttribute('href') === location.hash) { ev.preventDefault(); rutaActual = ''; mostrar(); }
  });
  await mostrar();
  traerMarca();

  // v0.28 · respaldo semanal automático a la nube (Jefatura y RRHH; sin nube queda el recordatorio de Inicio)
  const revisarRespaldo = async () => {
    if (PRACTICA || selRol.value === 'terreno') return;
    const r = await respaldoSemanal({ subir: subirRespaldo, leer, escribir });
    if (r === 'subido') { avisar('Respaldo semanal guardado en la nube (carpeta Respaldos)'); if (leerRuta().base === 'inicio' || leerRuta().base === 'configuracion') { rutaActual = ''; mostrar(); } }
  };
  setTimeout(() => revisarRespaldo().catch(() => {}), 25000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') setTimeout(() => revisarRespaldo().catch(() => {}), 5000); });
  if (!PRACTICA) iniciarPanelNube({
    pastilla: $('sis-nube'),
    alLlegarDatos: async () => {
      await cargarPersonas(selPersona.value || leer('env_persona', ''));
      await traerMarca();
      pintarAvisos();
      if (montado && montado.refrescar) montado.refrescar();
      // No se borra lo que se está escribiendo: ni un encargo a medio armar ni un campo con el cursor dentro.
      else if (!contenedor.querySelector('form.enc, form.tec') && !(document.activeElement && document.activeElement.closest('#sis-contenido form'))) { rutaActual = ''; mostrar(); }
    },
  });
  window.__sistemaCargado = true;
  revisarInstalacion(VERSION_SISTEMA).then(mostrarAvisoInstalacion).catch(() => {});
}

arrancar().catch(err => {
  console.error(err);
  contenedor.innerHTML = `<div class="sis-error">No se pudo iniciar el Sistema: ${String(err.message || err).replace(/</g, '&lt;')}</div>`;
});

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(err => console.warn('Service worker no registrado:', err));
}

export { guardarPersona };
