// compartido/util.js — utilidades comunes a todos los módulos (igual en cada módulo).

// v0.21.1: lo primero es traer las preferencias de una instalación anterior (claves con el nombre antiguo).
import { migrarClavesAnteriores } from './nombres-anteriores.js';
migrarClavesAnteriores();

export function uuid() {
  if (globalThis.crypto && crypto.randomUUID) return crypto.randomUUID();
  // Respaldo para navegadores antiguos
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

const CLAVE_DISPOSITIVO = 'sistema_dispositivoId';
let dispositivoEnMemoria = null;

export function dispositivoId() {
  if (dispositivoEnMemoria) return dispositivoEnMemoria;
  try {
    let id = localStorage.getItem(CLAVE_DISPOSITIVO);
    if (!id) { id = uuid(); localStorage.setItem(CLAVE_DISPOSITIVO, id); }
    dispositivoEnMemoria = id;
  } catch (e) {
    dispositivoEnMemoria = uuid();
  }
  return dispositivoEnMemoria;
}

export function ahoraISO() { return new Date().toISOString(); }

/** Fecha local de hoy en formato aaaa-mm-dd */
export function hoyISO(fecha = new Date()) {
  const p = n => String(n).padStart(2, '0');
  return `${fecha.getFullYear()}-${p(fecha.getMonth() + 1)}-${p(fecha.getDate())}`;
}

/**
 * Sella un registro con los campos comunes de trazabilidad.
 * creadoEn solo se pone la primera vez; el resto se actualiza siempre.
 */
export function sellar(registro, { personaId = null, schemaVersion = 1 } = {}) {
  const ahora = ahoraISO();
  if (!registro.id) registro.id = uuid();
  if (!registro.creadoEn) registro.creadoEn = ahora;
  if (!registro.creadoPor) registro.creadoPor = personaId;
  registro.actualizadoEn = ahora;
  registro.dispositivoId = dispositivoId();
  registro.modificadoPor = personaId;
  registro.schemaVersion = schemaVersion;
  return registro;
}

/** Suma meses a una fecha aaaa-mm-dd y devuelve aaaa-mm-dd */
export function sumarMeses(fechaISO, meses) {
  if (!fechaISO) return null;
  const [a, m, d] = fechaISO.split('-').map(Number);
  const f = new Date(a, m - 1 + Number(meses), d);
  // Si el día no existe en el mes destino (31 → 30), JS se pasa al mes siguiente; se corrige al último día.
  if (f.getDate() !== d) f.setDate(0);
  return hoyISO(f);
}

/** Días desde a hasta b (fechas aaaa-mm-dd). Positivo si b es posterior. */
export function diasEntre(aISO, bISO) {
  const a = new Date(aISO + 'T12:00:00');
  const b = new Date(bISO + 'T12:00:00');
  return Math.round((b - a) / 86400000);
}

/** aaaa-mm-dd → dd-mm-aaaa (como se escribe en Chile) */
export function fechaLegible(fechaISO) {
  if (!fechaISO) return '—';
  const [a, m, d] = fechaISO.slice(0, 10).split('-');
  return `${d}-${m}-${a}`;
}

export function fechaHoraLegible(iso) {
  if (!iso) return '—';
  const f = new Date(iso);
  const p = n => String(n).padStart(2, '0');
  return `${p(f.getDate())}-${p(f.getMonth() + 1)}-${f.getFullYear()} ${p(f.getHours())}:${p(f.getMinutes())}`;
}

/** Quita tildes, pasa a mayúsculas y deja solo letras/números/espacios. Útil para comparar encabezados. */
export function normalizarTexto(t) {
  return String(t ?? '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toUpperCase().replace(/[^A-Z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
}

export function escapar(t) {
  return String(t ?? '').replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}

export function descargar(nombre, contenido, tipo = 'application/json') {
  const blob = contenido instanceof Blob ? contenido : new Blob([contenido], { type: tipo });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = nombre;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/** Carga un script externo una sola vez (por ejemplo, SheetJS para leer Excel). */
const scriptsCargados = new Map();
export function cargarScript(url) {
  if (scriptsCargados.has(url)) return scriptsCargados.get(url);
  const p = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = url; s.onload = res;
    s.onerror = () => { scriptsCargados.delete(url); rej(new Error('No se pudo cargar ' + url)); };
    document.head.appendChild(s);
  });
  scriptsCargados.set(url, p);
  return p;
}

/** Preferencias de este navegador (localStorage), sin fallar si no hay almacenamiento (v0.11.4: antes repetido en cada módulo). */
export const leerLS = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } };
export const escribirLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento */ } };
/** Preferencias guardadas como texto simple (sin JSON), p. ej. 'mes' o 'tarjetas' (v0.14.1: antes repetido en sistema.js y vistas.js). */
export const leerTexto = (k, d = '') => { try { return localStorage.getItem(k) || d; } catch { return d; } };
export const escribirTexto = (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };

/** v0.21.1 · Nombre de la empresa que eligió la instalación (Configuración › Marca). Se usa en etiquetas, PDF y archivos. */
export const NOMBRE_EMPRESA_DEFECTO = 'Mi empresa';
export function nombreEmpresa() {
  try { return (JSON.parse(localStorage.getItem('env_marca') || '{}').nombre || '').trim() || NOMBRE_EMPRESA_DEFECTO; } catch { return NOMBRE_EMPRESA_DEFECTO; }
}

/** v0.21.1 · Piezas de pantalla que estaban repetidas en varios módulos. */
export const vacio = (texto, extra = '') => `<div class="sis-vacio"><p>${texto}</p>${extra}</div>`;
export const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;
/** Texto de un campo de formulario, sin espacios a los lados. */
export const txtCampo = (fd, k) => String(fd.get(k) || '').trim();

/** v0.28 · Pesos chilenos, un solo formato en todo el Sistema: 186450 → «$186.450»; negativos «−$36.450». */
export function clp(n) {
  const v = Math.round(Number(n) || 0);
  return `${v < 0 ? '−' : ''}$${String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}
