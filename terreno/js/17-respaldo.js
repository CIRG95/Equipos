"use strict";

/* =========================================================================
   v0.1a — RESPALDO: exportar / importar todos los datos en un archivo .json
   (no incluye credenciales de nube). Importar FUSIONA por id: lo que ya existe
   con el mismo id se actualiza; lo demás se agrega. No borra nada.
   ========================================================================= */
async function construirRespaldo() {
  return {
    app: "terreno-topografia",
    schemaVersion: SCHEMA_VERSION,
    version: APP_VERSION,
    fecha: nowISO(),
    dispositivoId: getDeviceId(),
    // Se lee de la base (no de la memoria) para incluir también la papelera
    jornadas: await dbGetAll("jornadas"),
    levantamientos: await dbGetAll("levantamientos"),
    monografias: await dbGetAll("monografias"),
    plantillas: state.plantillas,
    marca: state.config.marca || null,
    monografiaDefaults: (() => { try { return JSON.parse(localStorage.getItem(MONOGRAFIA_DEFAULTS_KEY) || "null"); } catch (_) { return null; } })()
  };
}
async function exportarRespaldo() {
  const datos = await construirRespaldo();
  const blob = new Blob([JSON.stringify(datos)], { type: "application/json" });
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const nombre = "respaldo-terreno-" + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "-" + pad(d.getHours()) + pad(d.getMinutes()) + ".json";
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  const act = (l) => l.filter(noEliminado).length;
  const n = act(datos.jornadas) + " jornada(s), " + act(datos.levantamientos) + " levantamiento(s), " + act(datos.monografias) + " monografía(s)";
  const el = document.getElementById("respaldoEstado");
  if (el) el.textContent = "Respaldo generado: " + nombre + " — " + n;
  toast("Respaldo exportado");
}
async function importarRespaldo(file) {
  const estado = document.getElementById("respaldoEstado");
  try {
    const datos = JSON.parse(await file.text());
    if (!datos || !Array.isArray(datos.jornadas) || !Array.isArray(datos.levantamientos)) throw new Error("formato");
    const mono = Array.isArray(datos.monografias) ? datos.monografias : [];
    const act = (l) => l.filter(noEliminado).length;
    const msg = "Se importarán " + act(datos.jornadas) + " jornada(s), " + act(datos.levantamientos) +
      " levantamiento(s) y " + act(mono) + " monografía(s).\n\nSi un registro ya existe aquí, se conserva la versión más reciente; nada se borra.\n\n¿Continuar?";
    if (!confirm(msg)) return;
    let omitidos = 0;
    const fusionar = async (store, lista, nuevos) => {
      for (const reg of nuevos) {
        const actual = await dbGet(store, reg.id);
        if (actual && actual.actualizadoEn && (!reg.actualizadoEn || actual.actualizadoEn > reg.actualizadoEn)) { omitidos++; continue; }   // lo local, ya sellado, es más reciente que un respaldo sin sellos o más antiguo
        await dbPut(store, reg, { raw: true });   // conserva sellos originales
        const i = lista.findIndex((x) => x.id === reg.id);
        if (reg.eliminado) { if (i >= 0) lista.splice(i, 1); }
        else if (i >= 0) lista[i] = reg; else lista.push(reg);
      }
    };
    await fusionar("jornadas", state.jornadas, datos.jornadas);
    await fusionar("levantamientos", state.levantamientos, datos.levantamientos);
    await fusionar("monografias", state.monografias, mono);
    if (Array.isArray(datos.plantillas)) {
      datos.plantillas.forEach((pl) => { if (!state.plantillas.some((x) => x.id === pl.id)) state.plantillas.push(pl); });
      guardarPlantillas();
    }
    if (datos.marca && !(state.config.marca && (state.config.marca.logoEmpresa || state.config.marca.nombreEmpresa))) {
      state.config.marca = datos.marca; try { guardarConfig(); } catch (_) {}
    }
    if (datos.monografiaDefaults) { try { localStorage.setItem(MONOGRAFIA_DEFAULTS_KEY, JSON.stringify(datos.monografiaDefaults)); } catch (_) {} }
    if (!state.jornadaActivaId) { const j = state.jornadas.find((x) => x.estado === "abierta"); if (j) state.jornadaActivaId = j.id; }
    if (!state.levantamientoActivoId) { const l = state.levantamientos.find((x) => x.estado === "en_curso"); if (l) state.levantamientoActivoId = l.id; }
    if (sesTodas().some((x) => x.s.estado === "midiendo")) { tmrPedirWakeLock(); sesArrancarTick(); }
    renderHeader(); renderTabActual(); actualizarInfoPapelera();
    if (estado) estado.textContent = "Importado: " + act(datos.jornadas) + " jornada(s), " + act(datos.levantamientos) + " levantamiento(s), " + act(mono) + " monografía(s)." + (omitidos ? " " + omitidos + " registro(s) ya tenían una versión más reciente aquí y se conservaron." : "");
    toast("Respaldo importado");
  } catch (err) {
    if (estado) estado.textContent = "No se pudo importar: el archivo no es un respaldo válido de Terreno Topografía.";
    toast("Archivo de respaldo no válido");
  }
}
async function contarPapelera() {
  let n = 0;
  for (const st of ["jornadas", "levantamientos", "monografias"]) n += (await dbGetAll(st)).filter((x) => x.eliminado).length;
  return n;
}
async function actualizarInfoPapelera() {
  const el = document.getElementById("papeleraInfo");
  if (!el) return;
  const n = await contarPapelera();
  el.textContent = n ? "Papelera: " + n + " registro(s) eliminado(s) (siguen en los respaldos)." : "Papelera vacía.";
  const b = document.getElementById("btnVaciarPapelera");
  if (b) b.style.display = n ? "" : "none";
}
async function vaciarPapelera() {
  const n = await contarPapelera();
  if (!n) return;
  if (!confirm("¿Eliminar definitivamente los " + n + " registro(s) de la papelera? Esto no se puede deshacer.")) return;
  for (const st of ["jornadas", "levantamientos", "monografias"]) {
    for (const x of (await dbGetAll(st)).filter((r) => r.eliminado)) await dbDelete(st, x.id);
  }
  await actualizarInfoPapelera();
  toast("Papelera vaciada");
}
document.getElementById("btnConfig").addEventListener("click", () => { actualizarInfoPapelera(); renderAcercaVersion(); });
document.getElementById("btnVaciarPapelera").addEventListener("click", vaciarPapelera);
document.getElementById("btnCatastroTiposDefault").addEventListener("click", () => { document.getElementById("txtCatastroTipos").value = CATASTRO_TIPOS_DEFAULT; });

/* "Acerca de esta versión": lo mismo que trae el README, dentro de la app. */
const APP_NOTAS = {
  cambios: [
    "Versión 0.9.3: al cargar un gasto, la app lee la foto de la boleta y llena sola el monto, la fecha, el comercio y la categoría (todo se puede corregir, y tocando una línea del texto leído la usas como monto, fecha o comercio). La lectura se hace en el teléfono, sin enviar la foto a ningún lado; la primera vez descarga el lector (unos 10 MB) y queda guardado para usarlo sin señal. Formato de pesos unificado ($29.700). Paquete de conexión 1.10.",
    "Versión 0.9.2: en Gastos, el botón «Eliminar» está a la vista en cada gasto (con confirmación y «Deshacer»); puedes marcar un gasto como personal (no se cobra ni se rinde); la tarjeta «Este mes» muestra lo gastado, lo abonado y lo que queda por cobrar por proyecto; y puedes registrar los abonos que te depositan, siempre por proyecto. Paquete de conexión 1.9.",
    "Versión 0.9.1: nombres internos genéricos (paquete de conexión 1.8, archivo js/sistema-conexion.js). La primera vez que se abre, copia sola los datos y la vinculación de la versión anterior: no hay que volver a vincular.",
    "Versión 0.9.0: el Sistema prepara y el teléfono registra. Con el teléfono vinculado, el checklist de cada trabajo, el semáforo de nivelación y los tipos de catastro vienen del Sistema (Configuración › Checklist de terreno); en el teléfono solo se marcan.",
    "Al elegir un proyecto del Sistema, la jornada trae cargado el checklist de sus tipos de trabajo (ya no hay que elegir los trabajos). «Cambiar» permite ajustarlo.",
    "Registrar muestra solo los instrumentos del proyecto («Ver todos los tipos» para el resto) y sugiere los equipos que llevas según el checklist de salida.",
    "Barra inferior más corta en el teléfono: Hoy · Registrar · Gastos. «Mis jornadas» se abre desde Hoy y «Monografías» desde Registrar, con botón para volver. En modo computador se ven todas las pestañas.",
    "Sin vincular, la app funciona igual que antes. Paquete de conexión 1.7 (configTerreno, checklistDeProyecto)."
  ],
  probar: [
    "Abrir la app ya vinculada después de actualizar: debe seguir vinculada a la misma persona, con sus proyectos y gastos.",
    "En el Sistema, editar el checklist de «Dron — Aerofotogrametría» y sincronizar; en el teléfono, iniciar una jornada de un proyecto de vuelo: debe traer el checklist editado.",
    "Registrar con un proyecto de nivelación: solo debe aparecer el nivel; «Ver todos los tipos» muestra el resto.",
    "Desvincular el teléfono: vuelven las plantillas y ajustes propios del teléfono."
  ],
  conocidos: [
    "Google entrega sesiones de una hora: si la señal vuelve después, la subida a Google Drive puede pedir un toque en la pastilla de la nube para renovar la sesión. Nextcloud se reconecta solo.",
    "La primera apertura (instalación) necesita internet; desde entonces la app funciona sin señal.",
    "Gastos necesita el teléfono vinculado con el Sistema (⚙ → Sistema). La foto de la boleta es obligatoria en Terreno.",
    "Enviar la rendición, depósitos y pagos se hacen en el Sistema.",
    "El mapa necesita internet; sin internet se ve el fondo liso y los puntos igual.",
    "Hay dos conexiones de Google distintas: la de Terreno (⚙ Nube, por jornada) y la del Sistema (⚙ Sistema). Se unificarán con la nube común.",
    "Consultar el pronóstico necesita internet (Open-Meteo, NOAA). Open-Meteo es gratis solo para uso no comercial.",
    "El Excel sigue sin tocar. CNR y SERVIU siguen sin valores propios."
  ]
};
function renderAcercaVersion() {
  const el = document.getElementById("acercaVersion");
  if (!el) return;
  const lista = (a) => "<ul style='margin:4px 0 8px 18px; padding:0;'>" + a.map((x) => "<li>" + escapeHtml(x) + "</li>").join("") + "</ul>";
  el.innerHTML = "<details><summary><strong>Acerca de esta versión (v" + APP_VERSION + ")</strong></summary>" +
    "<p class='muted' style='margin:6px 0 2px;'><strong>Qué cambia</strong></p>" + lista(APP_NOTAS.cambios) +
    "<p class='muted' style='margin:6px 0 2px;'><strong>Qué se está probando</strong></p>" + lista(APP_NOTAS.probar) +
    "<p class='muted' style='margin:6px 0 2px;'><strong>Conocido / pendiente</strong></p>" + lista(APP_NOTAS.conocidos) +
    "<p class='muted' style='font-size:12px;'>Formato de datos v" + SCHEMA_VERSION + " · dispositivo " + escapeHtml(getDeviceId().slice(0, 8)) + "</p></details>";
}
document.getElementById("btnExportarRespaldo").addEventListener("click", exportarRespaldo);
document.getElementById("inpImportarRespaldo").addEventListener("change", async (e) => {
  const f = e.target.files[0]; e.target.value = "";
  if (f) await importarRespaldo(f);
});
