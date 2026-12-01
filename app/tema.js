// app/tema.js — v0.24 · Modo oscuro activable. La preferencia se guarda en este equipo (env_tema): 'claro' (por defecto), 'oscuro' o
// 'auto' (sigue al teléfono o al computador). El tema se aplica con html[data-tema="oscuro"]; los colores están en app/tema-oscuro.css.
// index.html repite las primeras líneas de este archivo en un script mínimo del <head> para que no haya destello claro al abrir.

import { leerTexto, escribirTexto } from '../compartido/util.js';

export const TEMAS = ['claro', 'oscuro', 'auto'];
export const NOMBRE_TEMA = { claro: 'Claro', oscuro: 'Oscuro', auto: 'Automático' };
export const COLOR_BARRA = { claro: '#FFFFFF', oscuro: '#14171A' };

/** Tema que se ve ('claro' u 'oscuro') según la preferencia y si el equipo pide colores oscuros. */
export function temaEfectivo(preferencia, sistemaOscuro) {
  if (preferencia === 'oscuro') return 'oscuro';
  if (preferencia === 'auto') return sistemaOscuro ? 'oscuro' : 'claro';
  return 'claro';
}

export const preferenciaTema = () => { const t = leerTexto('env_tema', 'claro'); return TEMAS.includes(t) ? t : 'claro'; };
const sistemaOscuro = () => { try { return matchMedia('(prefers-color-scheme: dark)').matches; } catch { return false; } };

/** Pone el tema en la página (y el color de la barra del navegador). */
export function aplicarTema(preferencia = preferenciaTema()) {
  const t = temaEfectivo(preferencia, sistemaOscuro());
  document.documentElement.dataset.tema = t;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', COLOR_BARRA[t]);
  return t;
}

export function fijarTema(preferencia) {
  if (!TEMAS.includes(preferencia)) return null;
  escribirTexto('env_tema', preferencia);
  return aplicarTema(preferencia);
}

/** En 'auto', sigue los cambios del equipo (p. ej. el teléfono pasa a modo oscuro de noche). */
export function escucharCambiosDelEquipo() {
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (preferenciaTema() === 'auto') aplicarTema(); }); } catch { /* sin matchMedia */ }
}
