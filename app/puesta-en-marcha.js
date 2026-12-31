// app/puesta-en-marcha.js — v0.27 · Lo que hace simple instalar la plataforma en la empresa:
//   · «Puesta en marcha»: checklist en Inicio para Jefatura y RRHH (se oculta sola al terminar).
//   · «Ayuda y respaldo» (en Configuración): modo práctica, enlace + QR para el equipo, reportar un problema, novedades.
//   · Respaldo semanal: automático a la nube si está conectada; si no, recordatorio con un clic.
// Solo arma pantallas y atiende sus botones; los datos salen de los módulos que ya existen.

import { escapar as esc, cargarScript, leerTexto as leer, escribirTexto as escribir, hoyISO } from '../compartido/util.js';
import { estado as estadoNube } from '../compartido/nube.js';
import { descargarRespaldo } from '../compartido/respaldo.js';
import { PRACTICA } from '../compartido/practica.js';
import { VERSION_SISTEMA } from './version.js';

// ── Novedades: lo último primero, en palabras de quien trabaja (no del código) ──
export const NOVEDADES = [
  { version: '0.29.3', titulo: 'Seguridad', items: [
    'Política de seguridad de contenido en el Sistema y en Terreno: solo se ejecutan los scripts propios y el de Google para conectar la nube.',
    'Importar planillas Excel: límite de 15 MB. Nuevo .gitignore y pruebas que vigilan que no se suban claves.',
  ] },
  { version: '0.29.2', titulo: 'Mapas y tablas corregidos', items: [
    'Los mapas (Planificación, Vuelos, Monografías) y la foto del gasto recuperan su altura: el rediseño los había achatado.',
    'En Planificación, si falta la tabla de tiempos de ocupación GNSS, se avisa con un enlace a Configuración en vez de mostrar «[tabla de tiempos]».',
  ] },
  { version: '0.29.1', titulo: 'Ajustes del diseño en el teléfono', items: [
    'Encabezado ordenado: el logo, «+», búsqueda, avisos, nube (solo el punto de estado) y ajustes caben en una fila sin taparse.',
    'El calendario de Inicio se lee completo (se desliza hacia el lado) y la fecha ya no se parte.',
  ] },
  { version: '0.29', titulo: 'Nuevo diseño de la plataforma', items: [
    'Jerarquía visual: lo más importante del día va destacado, los títulos y las cifras se leen primero.',
    'Todo medido en una cuadrícula de 8 puntos y con una escala de letras única (12 · 14 · 16 · 20 · 24 · 32 · 40).',
    'Vidrio en capas: barra lateral y superior, menús flotantes y ventanas con distinta transparencia.',
    'Luz ambiental suave de fondo, en modo claro y oscuro. Si el equipo no soporta transparencias, se ven sólidos.',
  ] },
  { version: '0.28', titulo: 'Boletas que se leen solas', items: [
    'Al sacar la foto de una boleta, el teléfono sugiere monto, fecha y comercio; tú confirmas o tocas el texto que quieres usar.',
    'Respaldo semanal automático en la carpeta «Respaldos» de la nube (Jefatura y RRHH).',
    'Un solo formato de pesos en todo el Sistema: $29.700.',
  ] },
  { version: '0.27', titulo: 'Plataforma de trabajo', items: [
    'Menú lateral agrupado en Trabajo, Recursos y Finanzas (se puede plegar); arriba, búsqueda con Ctrl K y el botón «+ Nuevo».',
    'Filtro global de proyecto: elige uno y Gastos, Calendario, Entregas, Vuelos y Proyectos muestran solo ese.',
    'Gastos: botón «Eliminar» a la vista, gastos personales que no se cobran, abonos por proyecto y resumen del mes (Excel y PDF).',
    'Modo práctica con datos inventados para aprender sin tocar lo real, y recordatorio semanal de respaldo.',
  ] },
  { version: '0.26', titulo: 'Más liviano y rápido', items: ['Revisión de optimización: arranque más rápido y sin código repetido.'] },
];

// ── Errores recientes (para «Reportar un problema») ──
const errores = [];
export function vigilarErrores() {
  const guardar = t => { errores.push(`${new Date().toLocaleTimeString('es-CL')} ${String(t).slice(0, 300)}`); if (errores.length > 5) errores.shift(); };
  addEventListener('error', e => guardar(`${e.message} (${(e.filename || '').split('/').pop()}:${e.lineno})`));
  addEventListener('unhandledrejection', e => guardar(`Promesa rechazada: ${e.reason && e.reason.message ? e.reason.message : e.reason}`));
}

function textoReporte(ctx) {
  return [`Problema en el Sistema (escribe aquí qué pasó y qué esperabas):`, '', '',
    '— Datos para quien lo revise —', `Versión: ${VERSION_SISTEMA}${PRACTICA ? ' (modo práctica)' : ''}`, `Perfil: ${ctx.nombreRol || ctx.rol}`, `Pantalla: ${location.hash || '#/inicio'}`,
    `Navegador: ${navigator.userAgent}`, `Errores recientes: ${errores.length ? '\n  ' + errores.join('\n  ') : 'ninguno'}`].join('\n');
}

// ── Puesta en marcha (Inicio de Jefatura y RRHH) ──
export async function tarjetaPuestaEnMarcha(ctx, { personas, proyectos }) {
  if (ctx.rol === 'terreno' || leer('env_pem_oculta', '') === '1' || PRACTICA) return '';
  const nube = estadoNube();
  const pasos = [
    ['Ponle el nombre y el color de tu empresa', ctx.marca.nombre !== 'Mi empresa', '#/configuracion', 'Abrir Configuración'],
    ['Conecta la nube para que todos vean los mismos datos', !!(nube.conectado || nube.configurado), null, 'Conectar la nube', 'abrir-nube'],
    ['Agrega a tus personas (con su cargo)', personas.length > 0, '#/personal', 'Ir a Personas'],
    ['Elige quién eres tú', !!ctx.personaId, '#/quien', 'Elegir'],
    ['Crea tu primer proyecto', proyectos.some(p => p.id && p.nombre && p.estado !== 'cerrado' && p.nombre !== 'Oficina'), ctx.rol === 'direccion' ? '#/encargo/nuevo' : '#/proyectos', 'Crear'],
  ];
  const hechos = pasos.filter(p => p[1]).length;
  if (hechos === pasos.length) return '';
  return `<section class="sis-tarjeta sis-destacada pem"><div class="sis-cab"><h2>Puesta en marcha · ${hechos} de ${pasos.length}</h2>
      <button type="button" class="sis-btn chico" data-accion="pem-ocultar" title="Ocultar esta guía">Ocultar</button></div>
    <div class="pem-barra" role="img" aria-label="${hechos} de ${pasos.length} pasos hechos"><i style="width:${Math.round(hechos / pasos.length * 100)}%"></i></div>
    <ol class="pem-lista">${pasos.map(([t, ok, href, txt, acc]) => `<li class="${ok ? 'hecho' : ''}"><span class="pem-marca" aria-hidden="true">${ok ? '✓' : ''}</span><span>${esc(t)}</span>
      ${ok ? '' : acc ? `<button type="button" class="sis-btn chico" data-accion="${acc}">${esc(txt)}</button>` : `<a class="sis-btn chico" href="${href}">${esc(txt)}</a>`}</li>`).join('')}</ol>
    <p class="sis-tenue">¿Quieres aprender antes de cargar datos reales? <a href="${urlPractica()}">Abre el modo práctica</a>: trae datos inventados y no toca lo tuyo.</p></section>`;
}

export const urlPractica = () => { const u = new URL(location.href); u.hash = '#/inicio'; u.search = '?practica=1'; return u.toString(); };
export const urlEquipo = () => { const u = new URL(location.href); u.hash = ''; u.search = ''; return u.toString(); };

// ── Ayuda y respaldo (Configuración) ──
export async function tarjetaAyuda(ctx) {
  let qr = '';
  try {
    if (!globalThis.qrcode) await cargarScript('vendor/qrcode.js');
    const q = globalThis.qrcode(0, 'M'); q.addData(urlEquipo()); q.make();
    qr = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  } catch (e) { console.warn(e); }
  const ult = leer('env_respaldo', '');
  const enNube = leer('env_respaldo_nube', '');
  const nov = NOVEDADES.map(n => `<details class="cfg-nov"${n === NOVEDADES[0] ? ' open' : ''}><summary><b>v${n.version}</b> · ${esc(n.titulo)}</summary><ul>${n.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></details>`).join('');
  return `<section class="sis-tarjeta cfg-ancha" id="ayuda"><h2>Ayuda y respaldo</h2>
    <div class="cfg-ayuda">
      <div><h3>Sumar al equipo</h3>
        <p class="sis-tenue">Un solo enlace para todos. En el teléfono, ábrelo y usa «Agregar a la pantalla de inicio».</p>
        <p class="sis-codigo" style="word-break:break-all">${esc(urlEquipo())}</p>
        ${qr ? `<div class="sis-qr" role="img" aria-label="Código QR con el enlace del Sistema" style="max-width:160px">${qr}</div>` : ''}
        <div class="sis-acciones"><button type="button" class="sis-btn chico" data-accion="copiar-enlace">Copiar el enlace</button></div></div>
      <div><h3>Practicar sin miedo</h3>
        <p class="sis-tenue">${PRACTICA ? 'Estás en el modo práctica: los datos son inventados y no llegan a la nube.' : 'Abre una copia con datos inventados. Lo que hagas ahí no toca los datos reales ni la nube.'}</p>
        <div class="sis-acciones">${PRACTICA ? `<a class="sis-btn chico" href="${esc(urlEquipo())}#/inicio">Volver a los datos reales</a>` : `<a class="sis-btn chico" href="${esc(urlPractica())}">Abrir el modo práctica</a>`}</div>
        <h3 style="margin-top:16px">Algo no funciona</h3>
        <p class="sis-tenue">Copia un mensaje con la versión, la pantalla y los últimos errores para pegarlo en el chat de soporte.</p>
        <div class="sis-acciones"><button type="button" class="sis-btn chico" data-accion="reportar-problema">Copiar reporte del problema</button></div></div>
      <div><h3>Respaldo</h3>
        <p class="sis-tenue">${enNube ? `Último respaldo automático en la nube: ${esc(enNube)}.` : 'Con la nube conectada, Jefatura y RRHH guardan solos un respaldo cada semana en la carpeta «Respaldos».'} ${ult && ult !== enNube ? `Última descarga manual: ${esc(ult)}.` : ''} Sin nube, el Sistema te lo recuerda cada semana. Los respaldos traen datos de personas: guárdalos en un lugar seguro.</p>
        <div class="sis-acciones"><button type="button" class="sis-btn chico" data-accion="respaldo-ahora">Descargar respaldo ahora</button></div></div>
    </div>
    <h3 style="margin-top:16px">Novedades</h3>${nov}</section>`;
}

// ── Botones de estas tarjetas. Devuelve true si el clic era de aquí y hay que repintar. ──
export async function manejarAyuda(b, ctx) {
  const a = b.dataset.accion;
  const copiar = async t => { try { await navigator.clipboard.writeText(t); return true; } catch { return false; } };
  if (a === 'pem-ocultar') { escribir('env_pem_oculta', '1'); return true; }
  if (a === 'copiar-enlace') { ctx.avisar((await copiar(urlEquipo())) ? 'Enlace copiado' : 'No se pudo copiar: selecciónalo y cópialo a mano'); return false; }
  if (a === 'reportar-problema') { ctx.avisar((await copiar(textoReporte(ctx))) ? 'Reporte copiado: pégalo en el chat de soporte' : 'No se pudo copiar el reporte'); return false; }
  if (a === 'respaldo-luego') { posponerRespaldo(); return true; }
  if (a === 'respaldo-ahora') { await descargarRespaldo([''], PRACTICA ? 'respaldo-practica' : 'respaldo-sistema'); escribir('env_respaldo', hoyISO()); ctx.avisar('Respaldo descargado'); return true; }
  return null; // no es de aquí
}

// ── Recordatorio de respaldo (cuando no hay nube que lo haga solo): una franja con un clic, solo a Jefatura/RRHH ──
export function recordatorioRespaldo(ctx) {
  if (PRACTICA || ctx.rol === 'terreno') return '';
  const ult = leer('env_respaldo', '');
  const dias = ult ? Math.floor((Date.now() - new Date(ult + 'T12:00:00').getTime()) / 86400000) : 999;
  if (dias < 7 || leer('env_respaldo_aviso', '') === hoyISO()) return '';
  return `<div class="sis-aviso-linea pem-respaldo">${ult ? `Hace ${dias} días que no descargas un respaldo.` : 'Aún no descargas un respaldo en este equipo.'}
    <button type="button" class="sis-btn chico" data-accion="respaldo-ahora">Descargar respaldo</button>
    <button type="button" class="sis-btn chico" data-accion="respaldo-luego">Recordarme mañana</button></div>`;
}
export function posponerRespaldo() { escribir('env_respaldo_aviso', hoyISO()); }
