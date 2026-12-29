/* sistema-conexion.js — GENERADO desde el Sistema de trabajo · app/conexion-terreno.js. No editar aquí. */
var SistemaConexion = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // app/conexion-terreno.js
  var conexion_terreno_exports = {};
  __export(conexion_terreno_exports, {
    CATEGORIAS_GASTO: () => CATEGORIAS_GASTO,
    PORCENTAJES_AVANCE: () => PORCENTAJES_AVANCE,
    VERSION: () => VERSION,
    alCambiarNube: () => alCambiarNube,
    alLlegarDatos: () => alLlegarDatos,
    alVincular: () => alVincular,
    boleta: () => boleta,
    checklistDeProyecto: () => checklistDeProyecto,
    codigoQR: () => codigoQR,
    companerosDeProyecto: () => companerosDeProyecto,
    conectarNube: () => conectarNube,
    configTerreno: () => configTerreno,
    desvincular: () => desvincular,
    eliminarGasto: () => eliminarGasto,
    estadoMonografias: () => estadoMonografias2,
    estadoNube: () => estadoNube,
    explicarVinculo: () => explicarVinculo,
    gastosDevueltos: () => gastosDevueltos,
    guardarGasto: () => guardarGasto2,
    iniciar: () => iniciar4,
    leerBoleta: () => leerBoleta,
    marcarTramoVolado: () => marcarTramoVolado2,
    miModo: () => miModo,
    misEquiposEnTerreno: () => misEquiposEnTerreno,
    misGastos: () => misGastos,
    misProyectos: () => misProyectos,
    persona: () => persona6,
    pintarLectura: () => pintarLectura,
    proyectosGastos: () => proyectosGastos,
    publicarJornada: () => publicarJornada2,
    publicarMonografia: () => publicarMonografia2,
    quitarAbono: () => quitarAbono,
    registrarAbono: () => registrarAbono,
    registrarAvance: () => registrarAvance2,
    registrarCharla: () => registrarCharla,
    reportar: () => reportar,
    restaurarAbono: () => restaurarAbono,
    restaurarGasto: () => restaurarGasto2,
    sincronizar: () => sincronizar2,
    subirFoto: () => subirFoto,
    tramosDeProyecto: () => tramosDeProyecto2,
    vincular: () => vincular,
    vuelosDeProyecto: () => vuelosDeProyecto
  });

  // compartido/esquema.js
  var porProyecto = [["proyectoId", "proyectoId"]];
  var porEquipo = [["equipoId", "equipoId"]];
  var ESQUEMA = [
    // compartido
    { nombre: "compartido_proyectos" },
    { nombre: "compartido_personas" },
    { nombre: "compartido_archivos", indices: [["dueno", ["duenoTipo", "duenoId"]]] },
    // Equipos
    { nombre: "equipos_equipos" },
    { nombre: "equipos_eventos", indices: [["equipoId", "equipoId"], ["proyectoId", "proyectoId"]] },
    { nombre: "equipos_alertas", indices: porEquipo },
    { nombre: "equipos_modelos" },
    { nombre: "equipos_certificados", indices: porEquipo },
    { nombre: "equipos_mantenciones", indices: porEquipo },
    { nombre: "equipos_notas", indices: porEquipo },
    // Vuelos
    { nombre: "vuelos_planes", indices: porProyecto },
    { nombre: "vuelos_drones" },
    { nombre: "local_vuelos_capas" },
    { nombre: "vuelos_avance", indices: [["hojaId", "hojaId"], ["proyectoId", "proyectoId"]] },
    // v0.18a: avance por sector
    // Seguimiento
    { nombre: "seguimiento_planes", indices: porProyecto },
    { nombre: "seguimiento_ciclos", indices: [["planId", "planId"]] },
    { nombre: "seguimiento_eventos", indices: [["cicloId", "cicloId"]] },
    { nombre: "seguimiento_entregas", indices: [["cicloId", "cicloId"]] },
    // Gastos (v0.13)
    { nombre: "gastos_gastos", indices: [["proyectoId", "proyectoId"], ["personaId", "personaId"], ["rendicionId", "rendicionId"]] },
    { nombre: "gastos_rendiciones", indices: [["proyectoId", "proyectoId"], ["personaId", "personaId"]] },
    { nombre: "gastos_eventos", indices: [["rendicionId", "rendicionId"]] },
    // Monografías (datos que llegan desde Terreno)
    { nombre: "terreno_monografias", indices: porProyecto },
    { nombre: "terreno_monografias_gabinete", indices: porProyecto },
    { nombre: "terreno_revisiones", indices: [["monografiaId", "monografiaId"], ["proyectoId", "proyectoId"]] },
    { nombre: "terreno_jornadas", indices: porProyecto },
    // Administración (v0.15): personal, flota, acreditación por mandante, comercial, seguridad y biblioteca
    { nombre: "compartido_mandantes" },
    { nombre: "admin_tipos_doc" },
    { nombre: "admin_documentos", indices: [["dueno", ["duenoTipo", "duenoId"]]] },
    { nombre: "admin_fichas" },
    { nombre: "admin_ausencias", indices: [["personaId", "personaId"]] },
    { nombre: "admin_licitaciones" },
    { nombre: "admin_vehiculos" },
    { nombre: "admin_viajes", indices: porProyecto },
    { nombre: "admin_guias", indices: porProyecto },
    { nombre: "admin_cotizaciones" },
    { nombre: "admin_seguridad", indices: porProyecto },
    { nombre: "admin_biblioteca" },
    { nombre: "admin_config" },
    // Planificación (v0.15): redes geodésicas y marcas de vuelo
    { nombre: "planif_redes", indices: porProyecto },
    { nombre: "planif_marcas", indices: porProyecto }
  ];

  // compartido/nombres-anteriores.js
  var P = "topoland";
  var BD_ANTERIOR = P;
  var CLAVES = ["nube", "nube_token", "dispositivoId", "conexion_persona", "conexion_carpeta", "conexion_codigo"];
  function migrarClavesAnteriores(ls = globalThis.localStorage) {
    if (!ls) return 0;
    let n = 0;
    for (const k of CLAVES) {
      try {
        const viejo = ls.getItem(`${P}_${k}`);
        if (viejo != null && ls.getItem(`sistema_${k}`) == null) {
          ls.setItem(`sistema_${k}`, viejo);
          n++;
        }
      } catch {
      }
    }
    return n;
  }

  // compartido/practica.js
  var PRACTICA = typeof location !== "undefined" && /[?&]practica(=|&|$)/.test(location.search || "");
  var NOMBRE_BD_PRACTICA = "sistema_practica";
  if (PRACTICA) {
    try {
      const P2 = "practica:";
      for (const S of [Storage.prototype]) {
        const get = S.getItem, set = S.setItem, del = S.removeItem;
        S.getItem = function(k) {
          return get.call(this, P2 + k);
        };
        S.setItem = function(k, v) {
          return set.call(this, P2 + k, v);
        };
        S.removeItem = function(k) {
          return del.call(this, P2 + k);
        };
      }
      localStorage.setItem("sistema_bd_migrada", "practica");
    } catch (e) {
      console.warn("Modo práctica: no se pudo aislar el almacenamiento", e);
    }
  }

  // compartido/almacen.js
  var NOMBRE_BD = PRACTICA ? NOMBRE_BD_PRACTICA : "sistema_trabajo";
  var CLAVE_MIGRADA = "sistema_bd_migrada";
  var registrados = /* @__PURE__ */ new Map();
  var promesaBD = null;
  var conexion = null;
  var cadena = Promise.resolve();
  function registrarAlmacenes(definiciones) {
    let nuevos = false;
    for (const d of definiciones) {
      const previo = registrados.get(d.nombre);
      if (!previo) {
        registrados.set(d.nombre, { ...d, indices: [...d.indices || []] });
        nuevos = true;
        continue;
      }
      for (const ind of d.indices || []) {
        if (!previo.indices.some(([n]) => n === ind[0])) {
          previo.indices.push(ind);
          nuevos = true;
        }
      }
    }
    if (nuevos) promesaBD = null;
  }
  function almacenesRegistrados() {
    return [...registrados.keys()];
  }
  registrarAlmacenes(ESQUEMA);
  var marcar = (k, v) => {
    try {
      globalThis[k] = v;
    } catch {
    }
  };
  var oyentes = /* @__PURE__ */ new Set();
  function alCambiar(fn) {
    oyentes.add(fn);
    return () => oyentes.delete(fn);
  }
  function avisarCambio(almacenes, opciones) {
    if (opciones && opciones.silencioso) return;
    for (const fn of oyentes) {
      try {
        fn(almacenes);
      } catch (e) {
        console.warn(e);
      }
    }
  }
  var MENSAJE_BLOQUEO = "Los datos están abiertos en otra app o pestaña (por ejemplo, la app de Terreno en segundo plano). Ciérrala desde las apps recientes y vuelve a abrir.";
  function abrirConVersion(version) {
    return new Promise((resolver, rechazar) => {
      marcar("__sistemaBdEsperando", true);
      const listo = () => {
        marcar("__sistemaBdEsperando", false);
        marcar("__sistemaBdBloqueada", false);
      };
      const req = version ? indexedDB.open(NOMBRE_BD, version) : indexedDB.open(NOMBRE_BD);
      req.onupgradeneeded = () => {
        const bd = req.result;
        const tx = req.transaction;
        for (const d of registrados.values()) {
          const almacen = bd.objectStoreNames.contains(d.nombre) ? tx.objectStore(d.nombre) : bd.createObjectStore(d.nombre, { keyPath: d.keyPath || "id" });
          for (const [nombreIndice, ruta] of d.indices || []) {
            if (!almacen.indexNames.contains(nombreIndice)) almacen.createIndex(nombreIndice, ruta);
          }
        }
      };
      let aviso = null;
      req.onsuccess = () => {
        clearTimeout(aviso);
        listo();
        const bd = req.result;
        bd.onversionchange = () => {
          bd.close();
          if (conexion === bd) conexion = null;
          promesaBD = null;
        };
        resolver(bd);
      };
      req.onerror = () => {
        clearTimeout(aviso);
        listo();
        rechazar(req.error);
      };
      req.onblocked = () => {
        clearTimeout(aviso);
        marcar("__sistemaBdBloqueada", true);
        aviso = setTimeout(() => {
          listo();
          rechazar(new Error(MENSAJE_BLOQUEO));
        }, 6e4);
      };
    });
  }
  function faltaAlgo(bd) {
    for (const d of registrados.values()) {
      if (!bd.objectStoreNames.contains(d.nombre)) return true;
      if ((d.indices || []).length) {
        const tx = bd.transaction(d.nombre, "readonly");
        const s = tx.objectStore(d.nombre);
        if (d.indices.some(([n]) => !s.indexNames.contains(n))) return true;
      }
    }
    return false;
  }
  var anteriorRevisada = false;
  function abrirSimple(nombre) {
    return new Promise((res, rej) => {
      const r = indexedDB.open(nombre);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
      r.onblocked = () => rej(new Error("bloqueada"));
    });
  }
  async function traerBaseAnterior() {
    anteriorRevisada = true;
    try {
      if (localStorage.getItem(CLAVE_MIGRADA)) return;
    } catch {
      return;
    }
    const listo = () => {
      try {
        localStorage.setItem(CLAVE_MIGRADA, (/* @__PURE__ */ new Date()).toISOString());
      } catch {
      }
    };
    let vieja;
    try {
      vieja = await abrirSimple(BD_ANTERIOR);
    } catch (e) {
      console.warn("No se pudo revisar la base anterior", e);
      return;
    }
    const nombres = [...vieja.objectStoreNames];
    if (!nombres.length) {
      vieja.close();
      try {
        indexedDB.deleteDatabase(BD_ANTERIOR);
      } catch {
      }
      listo();
      return;
    }
    const tx = vieja.transaction(nombres, "readonly");
    const defs = [], lecturas2 = [];
    for (const n of nombres) {
      const s = tx.objectStore(n);
      defs.push({ nombre: n, keyPath: s.keyPath || "id", indices: [...s.indexNames].map((i) => [i, s.index(i).keyPath]) });
      lecturas2.push(pedir(s.getAll()));
    }
    const datos = await Promise.all(lecturas2);
    vieja.close();
    registrarAlmacenes(defs);
    let bd = await abrirConVersion();
    if (faltaAlgo(bd)) {
      const v = bd.version + 1;
      bd.close();
      bd = await abrirConVersion(v);
    }
    conexion = bd;
    const tw = bd.transaction(nombres, "readwrite");
    let copiados = 0;
    nombres.forEach((n, i) => {
      const s = tw.objectStore(n);
      for (const reg of datos[i]) {
        const r = s.add(reg);
        r.onsuccess = () => {
          copiados++;
        };
        r.onerror = (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
        };
      }
    });
    await terminar(tw);
    console.info(`Datos de la instalación anterior copiados: ${copiados} registros en ${nombres.length} partes.`);
    listo();
  }
  function abrir() {
    if (promesaBD) return promesaBD;
    const p = cadena.then(async () => {
      if (!anteriorRevisada && typeof indexedDB !== "undefined") {
        try {
          await traerBaseAnterior();
        } catch (e) {
          console.warn("No se pudieron copiar los datos de la instalación anterior", e);
        }
      }
      let bd = conexion || await abrirConVersion();
      if (faltaAlgo(bd)) {
        const v = bd.version + 1;
        bd.close();
        conexion = null;
        bd = await abrirConVersion(v);
      }
      conexion = bd;
      return bd;
    });
    cadena = p.catch(() => {
    });
    promesaBD = p;
    p.catch(() => {
      if (promesaBD === p) promesaBD = null;
    });
    return p;
  }
  function pedir(req) {
    return new Promise((res, rej) => {
      req.onsuccess = () => res(req.result);
      req.onerror = () => rej(req.error);
    });
  }
  function terminar(tx) {
    return new Promise((res, rej) => {
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
      tx.onabort = () => rej(tx.error);
    });
  }
  async function obtener(almacen, id) {
    const bd = await abrir();
    return pedir(bd.transaction(almacen, "readonly").objectStore(almacen).get(id));
  }
  var VIGENCIA_LECTURA_MS = 1500;
  var lecturas = /* @__PURE__ */ new Map();
  var clonar = (v) => typeof structuredClone === "function" ? structuredClone(v) : v;
  function descartarLecturas(almacenes) {
    for (const a of almacenes) lecturas.delete(a);
  }
  async function todos(almacen) {
    let e = lecturas.get(almacen);
    if (!e || Date.now() - e.t > VIGENCIA_LECTURA_MS) {
      const promesa = abrir().then((bd) => pedir(bd.transaction(almacen, "readonly").objectStore(almacen).getAll()));
      e = { t: Date.now(), promesa };
      lecturas.set(almacen, e);
      const esta = e;
      promesa.catch(() => {
        if (lecturas.get(almacen) === esta) lecturas.delete(almacen);
      });
    }
    return clonar(await e.promesa);
  }
  async function porIndice(almacen, indice, valor) {
    const bd = await abrir();
    return pedir(bd.transaction(almacen, "readonly").objectStore(almacen).index(indice).getAll(valor));
  }
  async function guardar(almacen, registro, opciones) {
    const bd = await abrir();
    const tx = bd.transaction(almacen, "readwrite");
    tx.objectStore(almacen).put(registro);
    await terminar(tx);
    descartarLecturas([almacen]);
    avisarCambio([almacen], opciones);
    return registro;
  }
  async function guardarVarios(operaciones, opciones) {
    if (!operaciones.length) return;
    const bd = await abrir();
    const nombres = [...new Set(operaciones.map((o) => o.almacen))];
    const tx = bd.transaction(nombres, "readwrite");
    for (const o of operaciones) tx.objectStore(o.almacen).put(o.registro);
    await terminar(tx);
    descartarLecturas(nombres);
    avisarCambio(nombres, opciones);
  }
  async function vaciar(almacenes) {
    if (!almacenes.length) return;
    const bd = await abrir();
    const tx = bd.transaction(almacenes, "readwrite");
    for (const a of almacenes) tx.objectStore(a).clear();
    await terminar(tx);
    descartarLecturas(almacenes);
    avisarCambio(almacenes, { silencioso: true });
  }

  // compartido/util.js
  migrarClavesAnteriores();
  function uuid() {
    if (globalThis.crypto && crypto.randomUUID) return crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      return (c === "x" ? r : r & 3 | 8).toString(16);
    });
  }
  var CLAVE_DISPOSITIVO = "sistema_dispositivoId";
  var dispositivoEnMemoria = null;
  function dispositivoId() {
    if (dispositivoEnMemoria) return dispositivoEnMemoria;
    try {
      let id = localStorage.getItem(CLAVE_DISPOSITIVO);
      if (!id) {
        id = uuid();
        localStorage.setItem(CLAVE_DISPOSITIVO, id);
      }
      dispositivoEnMemoria = id;
    } catch (e) {
      dispositivoEnMemoria = uuid();
    }
    return dispositivoEnMemoria;
  }
  function ahoraISO() {
    return (/* @__PURE__ */ new Date()).toISOString();
  }
  function hoyISO(fecha = /* @__PURE__ */ new Date()) {
    const p = (n) => String(n).padStart(2, "0");
    return `${fecha.getFullYear()}-${p(fecha.getMonth() + 1)}-${p(fecha.getDate())}`;
  }
  function sellar(registro, { personaId = null, schemaVersion = 1 } = {}) {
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
  function sumarMeses(fechaISO, meses) {
    if (!fechaISO) return null;
    const [a, m, d] = fechaISO.split("-").map(Number);
    const f = new Date(a, m - 1 + Number(meses), d);
    if (f.getDate() !== d) f.setDate(0);
    return hoyISO(f);
  }
  function diasEntre(aISO, bISO) {
    const a = /* @__PURE__ */ new Date(aISO + "T12:00:00");
    const b = /* @__PURE__ */ new Date(bISO + "T12:00:00");
    return Math.round((b - a) / 864e5);
  }
  function normalizarTexto(t) {
    return String(t != null ? t : "").normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().replace(/[^A-Z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  }
  var scriptsCargados = /* @__PURE__ */ new Map();
  function cargarScript(url) {
    if (scriptsCargados.has(url)) return scriptsCargados.get(url);
    const p = new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = url;
      s.onload = res;
      s.onerror = () => {
        scriptsCargados.delete(url);
        rej(new Error("No se pudo cargar " + url));
      };
      document.head.appendChild(s);
    });
    scriptsCargados.set(url, p);
    return p;
  }

  // compartido/nube-drive.js
  var SCOPE = "https://www.googleapis.com/auth/drive";
  var CARPETA = "application/vnd.google-apps.folder";
  var URL_GIS = "https://accounts.google.com/gsi/client";
  function crearAdaptadorDrive({ clienteId, api = "https://www.googleapis.com" } = {}) {
    let token = null;
    let vence = 0;
    let clienteToken = null;
    let pendientes = [];
    const leerGuardado = () => {
      try {
        const g = JSON.parse(localStorage.getItem("sistema_nube_token") || "null");
        if (g && g.vence > Date.now()) {
          token = g.token;
          vence = g.vence;
        }
      } catch {
      }
    };
    const guardarToken = () => {
      try {
        localStorage.setItem("sistema_nube_token", JSON.stringify({ token, vence }));
      } catch {
      }
    };
    leerGuardado();
    function tokenVigente() {
      return token && Date.now() < vence;
    }
    async function conectar2({ forzarConsentimiento = false } = {}) {
      if (!clienteId) throw new Error("Falta el Client ID de Google (config.js o el panel de nube).");
      if (!/^https?:/.test(location.protocol)) throw new Error("Google solo permite conectar desde una dirección web (GitHub Pages), no con doble clic desde la carpeta.");
      if (!(globalThis.google && google.accounts && google.accounts.oauth2)) await cargarScript(URL_GIS);
      return new Promise((resolver, rechazar) => {
        pendientes.push({ resolver, rechazar });
        if (!clienteToken) {
          clienteToken = google.accounts.oauth2.initTokenClient({
            client_id: clienteId,
            scope: SCOPE,
            callback: (resp) => {
              const ps = pendientes;
              pendientes = [];
              if (resp.error) {
                ps.forEach((p) => p.rechazar(new Error(`Google respondió: ${resp.error}`)));
                return;
              }
              token = resp.access_token;
              vence = Date.now() + (Number(resp.expires_in) || 3600) * 1e3 - 6e4;
              guardarToken();
              ps.forEach((p) => p.resolver(true));
            },
            error_callback: (err) => {
              const ps = pendientes;
              pendientes = [];
              ps.forEach((p) => p.rechazar(new Error(err && err.type === "popup_closed" ? "Se cerró la ventana de Google sin conectar." : "No se pudo abrir la ventana de Google (¿bloqueador de ventanas?).")));
            }
          });
        }
        clienteToken.requestAccessToken({ prompt: forzarConsentimiento ? "consent" : "" });
      });
    }
    function usarToken(t, segundos = 3600) {
      token = t;
      vence = Date.now() + segundos * 1e3;
      guardarToken();
    }
    function desconectar() {
      if (token && globalThis.google && google.accounts && google.accounts.oauth2) {
        try {
          google.accounts.oauth2.revoke(token, () => {
          });
        } catch {
        }
      }
      token = null;
      vence = 0;
      try {
        localStorage.removeItem("sistema_nube_token");
      } catch {
      }
    }
    async function pedir2(ruta, opciones = {}) {
      if (!tokenVigente()) {
        const e = new Error("La conexión con Google venció. Toca «Reconectar».");
        e.sinToken = true;
        throw e;
      }
      const res = await fetch(api + ruta, { ...opciones, headers: { Authorization: `Bearer ${token}`, ...opciones.headers || {} } });
      if (res.status === 401) {
        token = null;
        vence = 0;
        const e = new Error("La conexión con Google venció. Toca «Reconectar».");
        e.sinToken = true;
        throw e;
      }
      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        const e = new Error(`Drive respondió ${res.status}: ${txt.slice(0, 200)}`);
        e.status = res.status;
        throw e;
      }
      return res;
    }
    const esc = (s) => String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
    const CAMPOS2 = "files(id,name,mimeType,modifiedTime,parents)";
    const extra = "&supportsAllDrives=true&includeItemsFromAllDrives=true&pageSize=1000";
    async function buscar(q) {
      const r = await pedir2(`/drive/v3/files?q=${encodeURIComponent(q)}&fields=${encodeURIComponent(CAMPOS2)}${extra}`);
      return (await r.json()).files || [];
    }
    async function datosCarpeta(id) {
      const r = await pedir2(`/drive/v3/files/${encodeURIComponent(id)}?fields=id,name,mimeType,capabilities(canAddChildren)&supportsAllDrives=true`);
      return r.json();
    }
    async function buscarCarpetas(nombre) {
      return buscar(`name='${esc(nombre)}' and mimeType='${CARPETA}' and trashed=false`);
    }
    async function crearCarpeta(nombre, padreId = null) {
      const r = await pedir2("/drive/v3/files?supportsAllDrives=true&fields=id,name", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: nombre, mimeType: CARPETA, ...padreId ? { parents: [padreId] } : {} })
      });
      return r.json();
    }
    const cacheCarpetas = /* @__PURE__ */ new Map();
    async function carpetaHija(padreId, nombre) {
      const k = `${padreId}/${nombre}`;
      if (cacheCarpetas.has(k)) return cacheCarpetas.get(k);
      const hay = await buscar(`name='${esc(nombre)}' and '${padreId}' in parents and mimeType='${CARPETA}' and trashed=false`);
      const id = hay[0] ? hay[0].id : (await crearCarpeta(nombre, padreId)).id;
      cacheCarpetas.set(k, id);
      return id;
    }
    async function asegurarRuta(raizId, ruta) {
      let id = raizId;
      for (const parte of ruta.split("/").filter(Boolean)) id = await carpetaHija(id, parte);
      return id;
    }
    async function listarArchivos(carpetaId) {
      return buscar(`'${carpetaId}' in parents and trashed=false and mimeType!='${CARPETA}'`);
    }
    async function subir({ carpetaId, nombre, blob, mime, archivoId = null }) {
      if (archivoId) {
        const r2 = await pedir2(`/upload/drive/v3/files/${encodeURIComponent(archivoId)}?uploadType=media&supportsAllDrives=true&fields=id,modifiedTime`, {
          method: "PATCH",
          headers: { "Content-Type": mime },
          body: blob
        });
        return r2.json();
      }
      const limite = "limite" + Math.random().toString(16).slice(2);
      const meta = { name: nombre, parents: [carpetaId], mimeType: mime };
      const cuerpo = new Blob([
        `--${limite}\r
Content-Type: application/json; charset=UTF-8\r
\r
${JSON.stringify(meta)}\r
`,
        `--${limite}\r
Content-Type: ${mime}\r
\r
`,
        blob,
        `\r
--${limite}--`
      ]);
      const r = await pedir2("/upload/drive/v3/files?uploadType=multipart&supportsAllDrives=true&fields=id,modifiedTime", {
        method: "POST",
        headers: { "Content-Type": `multipart/related; boundary=${limite}` },
        body: cuerpo
      });
      return r.json();
    }
    async function descargar2(archivoId) {
      const r = await pedir2(`/drive/v3/files/${encodeURIComponent(archivoId)}?alt=media&supportsAllDrives=true`);
      return r.blob();
    }
    return {
      nombre: "Google Drive",
      tokenVigente,
      conectar: conectar2,
      desconectar,
      usarToken,
      buscarCarpetas,
      crearCarpeta,
      datosCarpeta,
      asegurarRuta,
      listarArchivos,
      subir,
      descargar: descargar2
    };
  }
  function idDeEnlaceDrive(texto) {
    const t = String(texto || "").trim();
    const m = t.match(/folders\/([\w-]{10,})/) || t.match(/[?&]id=([\w-]{10,})/);
    if (m) return m[1];
    return /^[\w-]{10,}$/.test(t) ? t : null;
  }

  // compartido/nube.js
  var CLAVE = "sistema_nube";
  var PREFIJOS = ["equipos_", "compartido_", "vuelos_", "seguimiento_", "terreno_", "gastos_", "admin_", "planif_"];
  var ALM_ARCHIVOS = "compartido_archivos";
  var cfg = leerCfg();
  var adaptador = null;
  var opcionesAdaptador = {};
  var est = { sincronizando: false, error: null, ultimaSync: cfg.ultimaSync || null, ultimoResumen: null };
  var oyentesEstado = /* @__PURE__ */ new Set();
  var oyentesDatos = /* @__PURE__ */ new Set();
  var temporizador = null;
  var intervalo = null;
  var otraVez = false;
  function leerCfg() {
    try {
      return JSON.parse(localStorage.getItem(CLAVE) || "{}");
    } catch {
      return {};
    }
  }
  function guardarCfg() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(cfg));
    } catch {
    }
  }
  var sincronizable = (nombre) => PREFIJOS.some((p) => nombre.startsWith(p));
  function estado() {
    return {
      proveedor: "Google Drive",
      clienteId: cfg.clienteId || "",
      configurado: !!cfg.clienteId,
      conectado: !!(adaptador && adaptador.tokenVigente()),
      carpetaId: cfg.carpetaId || null,
      carpetaNombre: cfg.carpetaNombre || null,
      pendiente: !!cfg.sucio,
      ...est
    };
  }
  function emitir() {
    const e = estado();
    for (const fn of oyentesEstado) {
      try {
        fn(e);
      } catch (x) {
        console.warn(x);
      }
    }
  }
  function alEstado(fn) {
    oyentesEstado.add(fn);
    fn(estado());
    return () => oyentesEstado.delete(fn);
  }
  function alDatosRemotos(fn) {
    oyentesDatos.add(fn);
    return () => oyentesDatos.delete(fn);
  }
  function configurar({ clienteId, api } = {}) {
    if (clienteId && clienteId !== cfg.clienteId) {
      cfg.clienteId = clienteId.trim();
      guardarCfg();
      adaptador = null;
    }
    if (api) {
      opcionesAdaptador.api = api;
      adaptador = null;
    }
    if (!adaptador && cfg.clienteId) adaptador = crearAdaptadorDrive({ clienteId: cfg.clienteId, ...opcionesAdaptador });
    emitir();
  }
  async function conectar({ forzarConsentimiento = false } = {}) {
    configurar();
    if (!adaptador) throw new Error("Falta el Client ID de Google.");
    await adaptador.conectar({ forzarConsentimiento });
    est.error = null;
    emitir();
    if (cfg.carpetaId) programar(200);
  }
  async function usarCarpeta(idOEnlace, { nombre = null, empezarDesdeNube = false } = {}) {
    const id = idDeEnlaceDrive(idOEnlace);
    if (!id) throw new Error("No reconozco ese enlace o id de carpeta de Drive.");
    const d = await adaptador.datosCarpeta(id);
    if (d.mimeType && d.mimeType !== "application/vnd.google-apps.folder") throw new Error("Ese enlace no es una carpeta.");
    if (d.capabilities && d.capabilities.canAddChildren === false) throw new Error("Tienes acceso de solo lectura a esa carpeta. Pide que te la compartan como «Editor».");
    if (empezarDesdeNube) {
      await vaciar(almacenesRegistrados().filter(sincronizable));
      cfg.sucio = false;
    }
    cfg.carpetaId = id;
    cfg.carpetaNombre = nombre || d.name || id;
    cfg.vistos = {};
    delete cfg.miArchivoId;
    guardarCfg();
    emitir();
    await sincronizar();
    return estado();
  }
  function programar(ms = 4e3) {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => {
      sincronizar().catch(() => {
      });
    }, ms);
  }
  function iniciar({ cada = 9e4 } = {}) {
    configurar();
    alCambiar((almacenes) => {
      if (!almacenes.some(sincronizable)) return;
      cfg.sucio = true;
      guardarCfg();
      emitir();
      if (estado().conectado && cfg.carpetaId) programar();
    });
    clearInterval(intervalo);
    intervalo = setInterval(() => {
      if (estado().conectado && cfg.carpetaId && document.visibilityState === "visible") sincronizar().catch(() => {
      });
    }, cada);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && estado().conectado && cfg.carpetaId) programar(500);
    });
    addEventListener("online", () => {
      if (estado().conectado && cfg.carpetaId) programar(500);
    });
    if (estado().conectado && cfg.carpetaId) programar(800);
  }
  var sinDatos = (r) => {
    const { datos, ...resto } = r;
    return resto;
  };
  async function fotografia() {
    const almacenes = {};
    for (const nombre of almacenesRegistrados().filter(sincronizable)) {
      const regs = await todos(nombre);
      almacenes[nombre] = nombre === ALM_ARCHIVOS ? regs.map(sinDatos) : regs;
    }
    return { app: "sistema", formato: 1, dispositivoId: dispositivoId(), escritoEn: ahoraISO(), almacenes };
  }
  async function mezclar(remoto) {
    const conocidos = new Set(almacenesRegistrados());
    const ops = [];
    let cambios = 0;
    for (const [nombre, registros] of Object.entries(remoto.almacenes || {})) {
      if (!conocidos.has(nombre) || !sincronizable(nombre)) continue;
      for (const r of registros) {
        if (!r || !r.id) continue;
        const local = await obtener(nombre, r.id);
        if (local && (local.actualizadoEn || "") >= (r.actualizadoEn || "")) continue;
        const nuevo = { ...r };
        if (nombre === ALM_ARCHIVOS && local && local.datos && !nuevo.datos) nuevo.datos = local.datos;
        ops.push({ almacen: nombre, registro: nuevo });
        cambios++;
      }
    }
    if (ops.length) await guardarVarios(ops, { silencioso: true });
    return cambios;
  }
  async function subirArchivosPendientes(raiz) {
    let n = 0;
    for (const a of await todos(ALM_ARCHIVOS)) {
      if (a.eliminadoEn || !a.datos || a.nube && a.nube.estado === "subido") continue;
      const ruta = a.nube && a.nube.ruta || `Archivos/${a.nombre}`;
      const partes = ruta.split("/");
      const nombreArchivo = partes.pop();
      const carpetaId = await adaptador.asegurarRuta(raiz, partes.join("/"));
      const blob = await (await fetch(a.datos)).blob();
      const r = await adaptador.subir({ carpetaId, nombre: nombreArchivo, blob, mime: a.mime || blob.type });
      a.nube = { ...a.nube || {}, estado: "subido", id: r.id, ruta };
      a.actualizadoEn = ahoraISO();
      await guardar(ALM_ARCHIVOS, a, { silencioso: true });
      n++;
    }
    return n;
  }
  async function sincronizar() {
    if (!adaptador || !adaptador.tokenVigente() || !cfg.carpetaId) return null;
    if (est.sincronizando) {
      otraVez = true;
      return null;
    }
    est.sincronizando = true;
    est.error = null;
    emitir();
    const resumen2 = { recibidos: 0, archivosSubidos: 0, enviado: false };
    try {
      const raiz = cfg.carpetaId;
      const carpetaDatos = await adaptador.asegurarRuta(raiz, "datos");
      const mio = `${dispositivoId()}.json`;
      cfg.vistos = cfg.vistos || {};
      for (const f of await adaptador.listarArchivos(carpetaDatos)) {
        if (!f.name.endsWith(".json")) continue;
        if (f.name === mio) {
          cfg.miArchivoId = f.id;
          continue;
        }
        if (cfg.vistos[f.id] === f.modifiedTime) continue;
        const remoto = JSON.parse(await (await adaptador.descargar(f.id)).text());
        resumen2.recibidos += await mezclar(remoto);
        cfg.vistos[f.id] = f.modifiedTime;
      }
      resumen2.archivosSubidos = await subirArchivosPendientes(raiz);
      if (cfg.sucio || resumen2.recibidos || resumen2.archivosSubidos || !cfg.miArchivoId) {
        cfg.sucio = false;
        guardarCfg();
        const blob = new Blob([JSON.stringify(await fotografia())], { type: "application/json" });
        const r = await adaptador.subir({ carpetaId: carpetaDatos, nombre: mio, blob, mime: "application/json", archivoId: cfg.miArchivoId || null });
        cfg.miArchivoId = r.id;
        resumen2.enviado = true;
      }
      cfg.ultimaSync = est.ultimaSync = ahoraISO();
      est.ultimoResumen = resumen2;
      guardarCfg();
      if (resumen2.recibidos) for (const fn of oyentesDatos) {
        try {
          fn(resumen2);
        } catch (x) {
          console.warn(x);
        }
      }
      return resumen2;
    } catch (e) {
      console.warn("Sincronización:", e);
      est.error = e.message;
      if (!e.sinToken) {
        cfg.sucio = true;
        guardarCfg();
      }
      throw e;
    } finally {
      est.sincronizando = false;
      emitir();
      if (otraVez) {
        otraVez = false;
        programar(1e3);
      }
    }
  }
  async function descargarArchivo(registro) {
    if (!registro || !registro.nube || !registro.nube.id) return null;
    if (!adaptador || !adaptador.tokenVigente()) return null;
    return adaptador.descargar(registro.nube.id);
  }

  // compartido/catalogos.js
  var OFICINA_ID = "oficina";
  var ALM_PROYECTOS = "compartido_proyectos";
  var ALM_PERSONAS = "compartido_personas";
  registrarAlmacenes([{ nombre: ALM_PROYECTOS }, { nombre: ALM_PERSONAS }]);
  var proveedor = null;
  var activo = (r) => !r.eliminadoEn && r.activo !== false;
  var porNombre = (a, b) => a.nombre.localeCompare(b.nombre, "es");
  async function asegurarOficina() {
    const o = await obtener(ALM_PROYECTOS, OFICINA_ID);
    if (!o) await guardar(ALM_PROYECTOS, sellar({ id: OFICINA_ID, nombre: "Oficina", mandante: "Interno", especial: true }));
  }
  async function listarProyectos({ incluirOficina = true } = {}) {
    let lista;
    if (proveedor) lista = await proveedor.listarProyectos();
    else {
      let regs = await todos(ALM_PROYECTOS);
      if (!regs.some((p) => p.id === OFICINA_ID)) {
        await asegurarOficina();
        regs = await todos(ALM_PROYECTOS);
      }
      lista = regs.filter(activo);
    }
    lista = lista.filter((p) => incluirOficina || p.id !== OFICINA_ID);
    return lista.sort((a, b) => a.id === OFICINA_ID ? -1 : b.id === OFICINA_ID ? 1 : porNombre(a, b));
  }
  async function obtenerProyecto(id) {
    if (!id) return null;
    if (proveedor) return proveedor.obtenerProyecto(id);
    if (id === OFICINA_ID) await asegurarOficina();
    return obtener(ALM_PROYECTOS, id);
  }
  async function listarPersonas() {
    if (proveedor) return (await proveedor.listarPersonas()).sort(porNombre);
    return (await todos(ALM_PERSONAS)).filter(activo).sort(porNombre);
  }

  // compartido/papelera.js
  async function enviarAPapelera(almacen, id, { personaId = null, schemaVersion = 1 } = {}) {
    const r = await obtener(almacen, id);
    if (!r) return null;
    r.eliminadoEn = ahoraISO();
    r.eliminadoPor = personaId;
    sellar(r, { personaId, schemaVersion: r.schemaVersion || schemaVersion });
    return guardar(almacen, r);
  }
  async function restaurar(almacen, id, { personaId = null } = {}) {
    const r = await obtener(almacen, id);
    if (!r) return null;
    delete r.eliminadoEn;
    delete r.eliminadoPor;
    sellar(r, { personaId, schemaVersion: r.schemaVersion || 1 });
    return guardar(almacen, r);
  }

  // compartido/archivos.js
  var ALM = "compartido_archivos";
  registrarAlmacenes([{ nombre: ALM, indices: [["dueno", ["duenoTipo", "duenoId"]]] }]);
  var TAMANO_MAXIMO = 15 * 1024 * 1024;
  var LADO_MAXIMO_FOTO = 1600;
  function leerComoDataURL(blob) {
    return new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onload = () => res(fr.result);
      fr.onerror = () => rej(fr.error);
      fr.readAsDataURL(blob);
    });
  }
  async function reducirFoto(archivo) {
    try {
      const url = URL.createObjectURL(archivo);
      const img = await new Promise((res, rej) => {
        const i = new Image();
        i.onload = () => res(i);
        i.onerror = rej;
        i.src = url;
      });
      URL.revokeObjectURL(url);
      const escala = Math.min(1, LADO_MAXIMO_FOTO / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * escala);
      c.height = Math.round(img.height * escala);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      return { datos: c.toDataURL("image/jpeg", 0.85), mime: "image/jpeg" };
    } catch {
      return { datos: await leerComoDataURL(archivo), mime: archivo.type || "application/octet-stream" };
    }
  }
  var limpiar = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\w.\-]+/g, "_").replace(/_+/g, "_");
  async function guardarArchivo(archivo, meta, { personaId = null } = {}) {
    if (archivo.size > TAMANO_MAXIMO) throw new Error(`«${archivo.name}» pesa ${(archivo.size / 1048576).toFixed(1)} MB; el máximo es 15 MB.`);
    const esFoto = (archivo.type || "").startsWith("image/") && meta.rol !== "documento";
    const { datos, mime } = esFoto ? await reducirFoto(archivo) : { datos: await leerComoDataURL(archivo), mime: archivo.type || "application/pdf" };
    const nombre = archivo.name || `${meta.rol || "archivo"}.${mime.split("/")[1] || "bin"}`;
    const reg = sellar({
      modulo: meta.modulo || "",
      duenoTipo: meta.duenoTipo,
      duenoId: meta.duenoId,
      rol: meta.rol || "documento",
      proyectoId: meta.proyectoId || null,
      nombre,
      mime,
      tamano: Math.round((datos.length - datos.indexOf(",") - 1) * 0.75),
      ...meta.detalle ? { detalle: meta.detalle } : {},
      datos,
      nube: { estado: "local", ruta: meta.carpeta ? `${meta.carpeta}/${limpiar(nombre)}` : null }
    }, { personaId });
    return guardar(ALM, reg);
  }
  async function infoArchivo(id) {
    const a = id ? await obtener(ALM, id) : null;
    if (!a || a.eliminadoEn) return null;
    const { datos, ...resto } = a;
    return resto;
  }
  async function guardarArchivoDatos(dataURL, nombre, meta, ctx) {
    const blob = aBlob(dataURL);
    const archivo = new File([blob], nombre || `${meta.rol || "foto"}.${(blob.type.split("/")[1] || "jpg").replace("jpeg", "jpg")}`, { type: blob.type });
    return guardarArchivo(archivo, meta, ctx);
  }
  async function archivosDeProyecto(proyectoId, modulo = null) {
    const lista = (await todos(ALM)).filter((a) => a.proyectoId === proyectoId && !a.eliminadoEn && (!modulo || a.modulo === modulo));
    return lista.map(({ datos, ...resto }) => resto).sort((a, b) => b.creadoEn.localeCompare(a.creadoEn));
  }
  function aBlob(dataURL) {
    const [cab, b64] = dataURL.split(",");
    const mime = (cab.match(/data:([^;]+)/) || [])[1] || "application/octet-stream";
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  }
  var urlsCreadas = /* @__PURE__ */ new Map();
  async function urlArchivo(id) {
    if (urlsCreadas.has(id)) return urlsCreadas.get(id);
    const a = id ? await obtener(ALM, id) : null;
    if (!a || a.eliminadoEn) return null;
    if (!a.datos) {
      const blob = await descargarArchivo(a).catch(() => null);
      if (!blob) return null;
      a.datos = await leerComoDataURL(blob);
      await guardar(ALM, a, { silencioso: true });
    }
    const url = URL.createObjectURL(aBlob(a.datos));
    urlsCreadas.set(id, url);
    return url;
  }
  async function archivoAPapelera(id, { personaId = null } = {}) {
    urlsCreadas.delete(id);
    return enviarAPapelera(ALM, id, { personaId });
  }

  // modulos/equipos/modelo.js
  var SCHEMA_VERSION = 1;
  var ALM2 = {
    equipos: "equipos_equipos",
    eventos: "equipos_eventos",
    // solo se agregan, nunca se editan
    alertas: "equipos_alertas",
    modelos: "equipos_modelos",
    // especificaciones y documentos compartidos por modelo (marca + modelo)
    certificados: "equipos_certificados",
    mantenciones: "equipos_mantenciones",
    notas: "equipos_notas"
    // notas de terreno
  };
  var DEFINICIONES_ALMACENES = [
    { nombre: ALM2.equipos },
    { nombre: ALM2.eventos, indices: [["equipoId", "equipoId"], ["proyectoId", "proyectoId"]] },
    { nombre: ALM2.alertas, indices: [["equipoId", "equipoId"]] },
    { nombre: ALM2.modelos },
    { nombre: ALM2.certificados, indices: [["equipoId", "equipoId"]] },
    { nombre: ALM2.mantenciones, indices: [["equipoId", "equipoId"]] },
    { nombre: ALM2.notas, indices: [["equipoId", "equipoId"]] }
  ];
  var CAMPOS_ADMIN = [
    { clave: "nActivoFijo", etiqueta: "N° activo fijo" },
    { clave: "fechaCompra", etiqueta: "Fecha de compra", tipo: "date" },
    { clave: "proveedorCompra", etiqueta: "Proveedor" },
    { clave: "valorCompra", etiqueta: "Valor de compra ($)", tipo: "number" },
    { clave: "garantiaHasta", etiqueta: "Garantía hasta", tipo: "date" },
    { clave: "seguroCompania", etiqueta: "Seguro: compañía" },
    { clave: "seguroPoliza", etiqueta: "Seguro: póliza" },
    { clave: "seguroVence", etiqueta: "Seguro: vence", tipo: "date", venceAviso: "Seguro" },
    { clave: "dgacRegistro", etiqueta: "Registro DGAC", soloCategoria: "Dron (RPAS)" },
    { clave: "dgacVence", etiqueta: "Registro DGAC: vence", tipo: "date", venceAviso: "Registro DGAC", soloCategoria: "Dron (RPAS)" }
  ];
  var MARCAS_NO_APLICA = ["-", "—", "–", "N/A", "NA", "NO APLICA", "NO CORRESPONDE"];
  var PERIODO_CALIBRACION_MESES = 12;
  var DIAS_AVISO_CALIBRACION = 30;
  function migrarEquipo(eq) {
    if (!eq) return eq;
    if (eq.descripcion === void 0) eq.descripcion = eq.detalle || "";
    delete eq.detalle;
    if (eq.calibracionNoAplica === void 0) eq.calibracionNoAplica = false;
    if (!Array.isArray(eq.accesorios)) {
      eq.accesorios = (eq.componentes || []).map((nombre, i) => ({ id: `a${i}`, nombre, cantidad: 1, serie: "", estado: "bueno" }));
    }
    delete eq.componentes;
    if (!eq.admin) eq.admin = {};
    return eq;
  }
  function vencimientosAdmin(eq, hoy = hoyISO()) {
    const salida = [];
    for (const c of CAMPOS_ADMIN) {
      if (!c.venceAviso) continue;
      if (c.soloCategoria && c.soloCategoria !== eq.categoria) continue;
      const f = eq.admin && eq.admin[c.clave];
      if (!f) continue;
      const dias = diasEntre(hoy, f);
      salida.push({ nombre: c.venceAviso, fecha: f, dias, nivel: dias < 0 ? "vencida" : dias <= DIAS_AVISO_CALIBRACION ? "por_vencer" : "ok" });
    }
    return salida;
  }
  function estadoCalibracion(equipo, hoy = hoyISO()) {
    if (equipo.calibracionNoAplica) return { nivel: "no_aplica", proxima: null, dias: null };
    if (!equipo.fechaUltimaCalibracion) return { nivel: "sin_dato", proxima: null, dias: null };
    const proxima = sumarMeses(equipo.fechaUltimaCalibracion, equipo.periodoCalibracionMeses || PERIODO_CALIBRACION_MESES);
    const dias = diasEntre(hoy, proxima);
    const nivel = dias < 0 ? "vencida" : dias <= DIAS_AVISO_CALIBRACION ? "por_vencer" : "ok";
    return { nivel, proxima, dias };
  }
  function calcularUbicacion(equipo, eventosAsc) {
    let u = { lugar: "oficina", proyectoId: OFICINA_ID, personaId: null, desde: equipo.fechaAlta || equipo.creadoEn };
    for (const e of eventosAsc) {
      if (e.tipo === "salida" || e.tipo === "traspaso") u = { lugar: "terreno", proyectoId: e.proyectoId, personaId: e.personaId, desde: e.fecha };
      else if (e.tipo === "regreso") u = { lugar: "oficina", proyectoId: OFICINA_ID, personaId: null, desde: e.fecha };
      else if (e.tipo === "alerta" && e.estadoAlerta === "en_mantencion") u = { lugar: "mantencion", proyectoId: null, personaId: null, desde: e.fecha };
      else if (e.tipo === "alerta" && e.estadoAlerta === "recibida" && u.lugar === "mantencion") u = { lugar: "oficina", proyectoId: OFICINA_ID, personaId: null, desde: e.fecha };
    }
    if (equipo.deBaja) u = { ...u, lugar: "baja" };
    return u;
  }
  function alertaActiva(a) {
    return !a.eliminadoEn && a.estado !== "cerrada";
  }
  function nombreCorto(eq) {
    const marcaYa = eq.marca && normalizarTexto(eq.modelo).includes(normalizarTexto(eq.marca));
    const partes = [eq.equipo, [marcaYa ? "" : eq.marca, eq.modelo].filter(Boolean).join(" ")].filter(Boolean);
    const unicas = partes.filter((p, i) => i === 0 || !normalizarTexto(partes[0]).includes(normalizarTexto(p)));
    return unicas.join(" · ") || eq.numeroSerie || "Equipo sin nombre";
  }

  // modulos/equipos/datos.js
  var personaActual = null;
  function iniciarDatos({ personaId = null } = {}) {
    registrarAlmacenes(DEFINICIONES_ALMACENES);
    personaActual = personaId;
  }
  function fijarPersona(personaId) {
    personaActual = personaId;
  }
  var sello = (r) => sellar(r, { personaId: personaActual, schemaVersion: SCHEMA_VERSION });
  var vivo = (r) => !r.eliminadoEn;
  var porFecha = (a, b) => (a.fecha || "").localeCompare(b.fecha || "");
  function nuevoEvento(datos) {
    return sello({
      equipoId: null,
      tipo: "",
      fecha: ahoraISO(),
      proyectoId: null,
      personaId: null,
      desdeProyectoId: null,
      checklist: [],
      faltantes: [],
      alertasAbiertas: [],
      avisos: [],
      nota: "",
      ...datos
    });
  }
  async function leerEquipo(id) {
    return migrarEquipo(await obtener(ALM2.equipos, id));
  }
  async function listarEquipos({ incluirEliminados = false } = {}) {
    const lista = (await todos(ALM2.equipos)).map(migrarEquipo);
    return incluirEliminados ? lista : lista.filter(vivo);
  }
  async function eventosDeEquipo(equipoId) {
    return (await porIndice(ALM2.eventos, "equipoId", equipoId)).sort(porFecha);
  }
  async function alertasDeEquipo(equipoId) {
    return (await porIndice(ALM2.alertas, "equipoId", equipoId)).filter(vivo).sort((a, b) => b.fechaReporte.localeCompare(a.fechaReporte));
  }
  function componerEstado(eq, eventosAsc, alertas) {
    return {
      equipo: eq,
      nombre: nombreCorto(eq),
      ubicacion: calcularUbicacion(eq, eventosAsc),
      calibracion: estadoCalibracion(eq),
      vencimientos: vencimientosAdmin(eq),
      alertasActivas: alertas.filter(alertaActiva)
    };
  }
  async function estadoDeEquipo(equipoId) {
    const eq = await leerEquipo(equipoId);
    if (!eq || eq.eliminadoEn) return null;
    const [eventos, alertas] = await Promise.all([eventosDeEquipo(equipoId), alertasDeEquipo(equipoId)]);
    return { ...componerEstado(eq, eventos, alertas), eventos, alertas };
  }
  async function listarConEstado() {
    var _a, _b;
    const [equipos, eventos, alertas] = await Promise.all([listarEquipos(), todos(ALM2.eventos), todos(ALM2.alertas)]);
    const evPor = {}, alPor = {};
    for (const e of eventos.sort(porFecha)) (evPor[_a = e.equipoId] || (evPor[_a] = [])).push(e);
    for (const a of alertas.filter(vivo)) (alPor[_b = a.equipoId] || (alPor[_b] = [])).push(a);
    return equipos.map((eq) => componerEstado(eq, evPor[eq.id] || [], alPor[eq.id] || []));
  }
  async function reportarAnomalia({ equipoId, descripcion, proyectoId = null, personaId = null, tipo = "problema", origen = null }) {
    const est2 = await estadoDeEquipo(equipoId);
    const quien = personaId || personaActual;
    const proyecto = proyectoId || est2 && est2.ubicacion.proyectoId || null;
    const ahora = ahoraISO();
    const alerta = sello({
      equipoId,
      descripcion,
      estado: "abierta",
      reportadaPor: quien,
      proyectoId: proyecto,
      tipo,
      origen,
      fechaReporte: ahora,
      historial: [{ estado: "abierta", fecha: ahora, personaId: quien, nota: descripcion }]
    });
    const ev = nuevoEvento({ equipoId, tipo: "alerta", alertaId: alerta.id, estadoAlerta: "abierta", personaId: quien, proyectoId: proyecto, nota: descripcion });
    await guardarVarios([{ almacen: ALM2.alertas, registro: alerta }, { almacen: ALM2.eventos, registro: ev }]);
    return alerta;
  }

  // modulos/equipos/importar.js
  var NO_APLICA = new Set(MARCAS_NO_APLICA.map(normalizarTexto).concat([""]));

  // modulos/equipos/ficha.js
  var dib = (d) => `<svg viewBox="0 0 120 160" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  var TRIPODE = '<path d="M60 92L30 152M60 92l30 60M60 92v62"/><path d="M42 92h36"/>';
  var DIBUJOS = {
    "Estación total": dib(`${TRIPODE}<rect x="42" y="34" width="36" height="52" rx="5"/><circle cx="60" cy="54" r="9"/><path d="M50 78h20"/><path d="M78 46h6v20h-6"/>`),
    "GNSS": dib('<ellipse cx="60" cy="26" rx="28" ry="10"/><path d="M32 26v8c0 6 13 10 28 10s28-4 28-10v-8"/><path d="M60 44v112"/><path d="M60 92h18v22H60"/>'),
    "Nivel": dib(`${TRIPODE}<rect x="26" y="60" width="68" height="20" rx="6"/><path d="M94 66h10v8H94M26 66h-8v8h8"/><path d="M48 80l-4 12h32l-4-12"/>`),
    "Dron (RPAS)": dib('<rect x="46" y="68" width="28" height="22" rx="6"/><path d="M46 72L22 56M74 72l24-16M46 86L22 102M74 86l24 16"/><ellipse cx="22" cy="54" rx="16" ry="4"/><ellipse cx="98" cy="54" rx="16" ry="4"/><ellipse cx="22" cy="104" rx="16" ry="4"/><ellipse cx="98" cy="104" rx="16" ry="4"/><circle cx="60" cy="96" r="5"/>'),
    "Escáner láser": dib(`${TRIPODE}<rect x="44" y="22" width="32" height="64" rx="10"/><circle cx="60" cy="50" r="8"/><path d="M48 40h24"/>`),
    "Otro": dib('<rect x="24" y="50" width="72" height="60" rx="6"/><path d="M48 50V38h24v12"/><path d="M24 74h72"/>')
  };

  // compartido/zip.js
  var TABLA_CRC = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();

  // modulos/equipos/pantallas.js
  var svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  var ICONOS = {
    lista: svg('<path d="M12 3l3 5H9l3-5z"/><path d="M12 8v5M12 13l-6 8M12 13l6 8M12 13v8"/>'),
    salida: svg('<path d="M14 4h5a1 1 0 011 1v14a1 1 0 01-1 1h-5"/><path d="M10 12h10M16 8l4 4-4 4"/><path d="M4 12h2"/>'),
    regreso: svg('<path d="M10 4H5a1 1 0 00-1 1v14a1 1 0 001 1h5"/><path d="M20 12H8M12 8l-4 4 4 4"/>'),
    alertas: svg('<path d="M12 3l9.5 17h-19L12 3z"/><path d="M12 10v4M12 17.5v.5"/>'),
    admin: svg('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),
    vacio: svg('<path d="M12 3l3 5H9l3-5z"/><path d="M12 8v5M12 13l-6 8M12 13l6 8M12 13v8"/>')
  };

  // modulos/equipos/equipos.js
  var ALMACENES = Object.values(ALM2);
  var iniciado = false;
  function iniciar2({ personaId } = {}) {
    if (!iniciado) {
      iniciarDatos({ personaId: personaId != null ? personaId : null });
      iniciado = true;
    } else if (personaId !== void 0) fijarPersona(personaId);
  }
  function resumen(est2) {
    if (!est2) return null;
    return {
      id: est2.equipo.id,
      nombre: est2.nombre,
      equipo: est2.equipo.equipo,
      marca: est2.equipo.marca,
      modelo: est2.equipo.modelo,
      descripcion: est2.equipo.descripcion,
      numeroSerie: est2.equipo.numeroSerie,
      categoria: est2.equipo.categoria,
      componentes: est2.equipo.accesorios.map((a) => a.nombre),
      // nombres (compatibilidad con v0.1)
      accesorios: est2.equipo.accesorios.map((a) => ({ ...a })),
      // [{ id, nombre, cantidad, serie, estado }]
      fechaUltimaCalibracion: est2.equipo.fechaUltimaCalibracion,
      calibracion: { ...est2.calibracion },
      // { nivel: ok|por_vencer|vencida|sin_dato|no_aplica, proxima, dias }
      ubicacion: { ...est2.ubicacion },
      // { lugar: oficina|terreno|mantencion|baja, proyectoId, personaId, desde }
      alertasActivas: est2.alertasActivas.map((a) => ({ id: a.id, estado: a.estado, descripcion: a.descripcion, fechaReporte: a.fechaReporte }))
    };
  }
  async function listarEquiposConEstado({ incluirBaja = false } = {}) {
    iniciar2();
    return (await listarConEstado()).filter((e) => incluirBaja || e.ubicacion.lugar !== "baja").map(resumen);
  }
  async function reportarProblema({ equipoId, descripcion, tipo = "problema", proyectoId = null, personaId = null, origen = "app-terreno" }) {
    iniciar2();
    const a = await reportarAnomalia({ equipoId, descripcion, tipo: tipo === "aviso" ? "aviso" : "problema", proyectoId, personaId, origen });
    return { id: a.id, estado: a.estado, fechaReporte: a.fechaReporte };
  }

  // modulos/seguimiento/datos.js
  var SCHEMA_VERSION2 = 1;
  var ALM3 = { planes: "seguimiento_planes", ciclos: "seguimiento_ciclos", eventos: "seguimiento_eventos", entregas: "seguimiento_entregas" };
  var persona = null;
  function iniciarDatos2({ personaId = null } = {}) {
    registrarAlmacenes([
      { nombre: ALM3.planes, indices: [["proyectoId", "proyectoId"]] },
      { nombre: ALM3.ciclos, indices: [["planId", "planId"]] },
      { nombre: ALM3.eventos, indices: [["cicloId", "cicloId"]] },
      { nombre: ALM3.entregas, indices: [["cicloId", "cicloId"]] }
    ]);
    persona = personaId;
  }
  function fijarPersona2(p) {
    persona = p;
  }
  var sello2 = (r) => sellar(r, { personaId: persona, schemaVersion: SCHEMA_VERSION2 });
  var vivo2 = (r) => !r.eliminadoEn;
  var recientes = (a, b) => (b.creadoEn || "").localeCompare(a.creadoEn || "");
  async function planDeProyecto(proyectoId) {
    return (await porIndice(ALM3.planes, "proyectoId", proyectoId)).filter(vivo2)[0] || null;
  }
  async function ciclosDePlan(planId) {
    return (await porIndice(ALM3.ciclos, "planId", planId)).filter(vivo2).sort(recientes);
  }
  async function eventosDeCiclo(cicloId) {
    return (await porIndice(ALM3.eventos, "cicloId", cicloId)).filter(vivo2);
  }
  async function agregarEventos(eventos) {
    const ahora = (/* @__PURE__ */ new Date()).toISOString();
    await guardarVarios(eventos.map((e) => ({ almacen: ALM3.eventos, registro: sello2({ ...e, creadoEn: ahora }) })));
  }

  // modulos/seguimiento/modelo.js
  var vacio = () => ({ terreno: "", por: "", prod: {}, entrega: "", nota: "", notaPor: "", notaEn: "" });
  function estadoCiclo(eventos) {
    const ord = eventos.filter((e) => !e.eliminadoEn).sort((a, b) => (a.creadoEn || "").localeCompare(b.creadoEn || "") || (a.orden || 0) - (b.orden || 0));
    const est2 = {};
    for (const e of ord) {
      const t = est2[e.tramoId] || (est2[e.tramoId] = vacio());
      if (e.tipo === "terreno") {
        t.terreno = e.valor || "";
        t.por = e.valor ? e.por || "" : "";
      } else if (e.tipo === "prod") t.prod[e.col] = e.valor;
      else if (e.tipo === "entrega") t.entrega = e.valor || "";
      else if (e.tipo === "nota") {
        t.nota = e.valor || "";
        t.notaPor = e.por || "";
        t.notaEn = e.creadoEn || "";
      }
    }
    return est2;
  }
  var estadoDe = (est2, tramoId) => est2[tramoId] || vacio();
  function prepararCambios(est2, cambios, { cicloId, planId, por = "" }) {
    var _a;
    const eventos = [], inversos = [];
    let orden = 0;
    for (const c of cambios) {
      const t = estadoDe(est2, c.tramoId);
      const antes = c.tipo === "terreno" ? t.terreno : c.tipo === "prod" ? t.prod[c.col] || "falta" : c.tipo === "entrega" ? t.entrega : t.nota;
      if ((antes || "") === (c.valor || "")) continue;
      const base2 = { cicloId, planId, tramoId: c.tramoId, tipo: c.tipo, col: c.col || null };
      eventos.push({ ...base2, valor: c.valor, por: (_a = c.por) != null ? _a : por, orden: orden++ });
      inversos.push({ tramoId: c.tramoId, tipo: c.tipo, col: c.col || null, valor: antes || (c.tipo === "prod" ? "falta" : ""), por: c.tipo === "terreno" ? t.por : c.tipo === "nota" ? t.notaPor : "" });
    }
    return { eventos, inversos };
  }

  // modulos/seguimiento/seguimiento.js
  var ALMACENES2 = Object.values(ALM3);
  var iniciado2 = false;
  function iniciar3({ personaId } = {}) {
    if (!iniciado2) {
      iniciarDatos2({ personaId: personaId != null ? personaId : null });
      iniciado2 = true;
    } else if (personaId !== void 0) fijarPersona2(personaId);
  }
  async function tramosDeProyecto(proyectoId) {
    iniciar3();
    const plan = await planDeProyecto(proyectoId);
    if (!plan) return null;
    const ciclo = (await ciclosDePlan(plan.id))[0] || null;
    const est2 = ciclo ? estadoCiclo(await eventosDeCiclo(ciclo.id)) : {};
    return {
      ciclo: ciclo ? { id: ciclo.id, nombre: ciclo.nombre } : null,
      areas: plan.areas.map((a) => ({ nombre: a.nombre, tramos: a.tramos.map((t) => {
        var _a, _b;
        const e = estadoDe(est2, t.id);
        return { id: t.id, n: t.n, nombre: t.nombre, ini: (_a = t.ini) != null ? _a : null, fin: (_b = t.fin) != null ? _b : null, volado: !!e.terreno, fecha: e.terreno, por: e.por, nota: e.nota };
      }) }))
    };
  }
  async function marcarTramoVolado(proyectoId, tramoId, { volado: volado2 = true, fecha = hoyISO(), por = "", nota = null } = {}) {
    iniciar3();
    const plan = await planDeProyecto(proyectoId);
    const ciclo = plan && (await ciclosDePlan(plan.id))[0];
    if (!ciclo) throw new Error("Este proyecto no tiene un mes de seguimiento abierto.");
    const est2 = estadoCiclo(await eventosDeCiclo(ciclo.id));
    const cambios = [{ tramoId, tipo: "terreno", valor: volado2 ? fecha : "", por }];
    if (nota != null) cambios.push({ tramoId, tipo: "nota", valor: nota, por });
    const { eventos } = prepararCambios(est2, cambios, { cicloId: ciclo.id, planId: plan.id, por });
    if (eventos.length) await agregarEventos(eventos.map((e) => ({ ...e, origen: "app-terreno" })));
    return eventos.length;
  }

  // modulos/monografias/datos.js
  var SCHEMA_VERSION3 = 1;
  var ALM4 = { mono: "terreno_monografias", gabinete: "terreno_monografias_gabinete", revisiones: "terreno_revisiones", jornadas: "terreno_jornadas" };
  var ESTADOS = {
    enviada: { texto: "Enviada desde terreno", color: "gris" },
    "en-revision": { texto: "En revisión", color: "azul" },
    lista: { texto: "Lista", color: "verde" },
    "con-observacion": { texto: "Con observación", color: "ambar" },
    borrador: { texto: "Creada en gabinete", color: "gris" }
  };
  var IMAGENES = ["clienteLogo", "croquisImg", "panoramicaImg"];
  var persona2 = null;
  var registrado = false;
  function iniciarDatos3({ personaId = null } = {}) {
    if (!registrado) {
      registrarAlmacenes([
        { nombre: ALM4.mono, indices: [["proyectoId", "proyectoId"]] },
        { nombre: ALM4.gabinete, indices: [["proyectoId", "proyectoId"]] },
        { nombre: ALM4.revisiones, indices: [["monografiaId", "monografiaId"], ["proyectoId", "proyectoId"]] },
        { nombre: ALM4.jornadas, indices: [["proyectoId", "proyectoId"]] }
      ]);
      registrado = true;
    }
    persona2 = personaId;
  }
  var sello3 = (r, p = persona2) => sellar(r, { personaId: p, schemaVersion: SCHEMA_VERSION3 });
  var vivo3 = (r) => r && !r.eliminadoEn;
  async function huella(texto) {
    try {
      const b = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(texto));
      return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
    } catch {
      return `${texto.length}-${texto.slice(-64)}`;
    }
  }
  var esDataURL = (v) => typeof v === "string" && v.startsWith("data:");
  var fechaCarpeta = (iso) => String(iso || (/* @__PURE__ */ new Date()).toISOString()).slice(0, 10);
  async function guardarFoto(dataURL, { proyectoId, duenoTipo = "terreno_foto", duenoId = null, detalle = {}, personaId = persona2, nombreProyecto: nombreProyecto2 = "" } = {}) {
    if (!esDataURL(dataURL)) throw new Error("La foto debe venir como dataURL.");
    const h = await huella(dataURL);
    const previa = (await archivosDeProyecto(proyectoId, "terreno")).find((a) => a.detalle && a.detalle.huella === h);
    if (previa) return previa.id;
    const tipo = detalle.tipo || "otra";
    const carpeta = `Proyectos/${nombreProyecto2 || proyectoId}/Terreno/${fechaCarpeta(detalle.hora)}`;
    const nombre = `${tipo}${detalle.punto ? "_" + detalle.punto : ""}_${String(detalle.hora || "").replace(/[^0-9]/g, "").slice(0, 14) || Date.now()}.jpg`;
    const reg = await guardarArchivoDatos(dataURL, nombre, { modulo: "terreno", duenoTipo, duenoId: duenoId || proyectoId, rol: "foto", proyectoId, carpeta, detalle: { ...detalle, tipo, huella: h } }, { personaId });
    return reg.id;
  }
  async function guardarImagenesDe(m, { proyectoId, personaId = persona2, nombreProyecto: nombreProyecto2 = "" } = {}) {
    const copia2 = { ...m };
    const det = (tipo, extra = {}) => ({ tipo, monografiaId: m.id, punto: m.puntoMedido || "", hora: m.fechaMedicion || m.creado || "", autor: m.operadorNombre || "", ...extra });
    for (const k of IMAGENES) {
      if (esDataURL(m[k])) copia2[k] = { archivo: await guardarFoto(m[k], { proyectoId, duenoTipo: "terreno_monografia", duenoId: m.id, personaId, nombreProyecto: nombreProyecto2, detalle: det(k === "croquisImg" ? "croquis" : k === "panoramicaImg" ? "panoramica" : "logo") }) };
    }
    copia2.fotosExtra = [];
    for (const f of m.fotosExtra || []) {
      const g = { ...f };
      if (esDataURL(f.img)) g.img = { archivo: await guardarFoto(f.img, { proyectoId, duenoTipo: "terreno_monografia", duenoId: m.id, personaId, nombreProyecto: nombreProyecto2, detalle: det("detalle", { leyenda: f.leyenda || "" }) }) };
      copia2.fotosExtra.push(g);
    }
    return copia2;
  }
  async function publicarMonografia(m, { proyectoId, personaId = persona2, nombreProyecto: nombreProyecto2 = "" } = {}) {
    if (!m || !m.id) throw new Error("La monografía no tiene id.");
    if (!proyectoId) throw new Error("Falta el proyecto del Sistema.");
    const copia2 = await guardarImagenesDe(m, { proyectoId, personaId, nombreProyecto: nombreProyecto2 });
    const previa = await obtener(ALM4.mono, m.id);
    const reg = sello3({ ...copia2, id: m.id, proyectoId, origen: "app-terreno", publicadoEn: (/* @__PURE__ */ new Date()).toISOString(), publicadoPor: personaId, creadoEn: previa ? previa.creadoEn : void 0 }, personaId);
    await guardar(ALM4.mono, reg);
    if (!previa) await agregarRevision({ monografiaId: m.id, proyectoId, estado: "enviada", observacion: "" }, personaId);
    return { id: m.id, estado: (await estadoDe2(m.id)).estado };
  }
  async function revisionesDe(monografiaId) {
    return (await porIndice(ALM4.revisiones, "monografiaId", monografiaId)).filter(vivo3).sort((a, b) => a.creadoEn.localeCompare(b.creadoEn));
  }
  async function agregarRevision({ monografiaId, proyectoId, estado: estado2, observacion = "" }, personaId = persona2) {
    if (!ESTADOS[estado2]) throw new Error("Estado desconocido: " + estado2);
    return guardar(ALM4.revisiones, sello3({ id: uuid(), monografiaId, proyectoId, estado: estado2, observacion: String(observacion || "").trim(), por: personaId }, personaId));
  }
  async function estadoDe2(monografiaId) {
    const r = (await revisionesDe(monografiaId)).pop();
    return r ? { estado: r.estado, observacion: r.observacion, revisadoPor: r.por, fecha: r.creadoEn } : { estado: "borrador", observacion: "", revisadoPor: null, fecha: null };
  }
  async function monografiasDeProyecto(proyectoId) {
    const [deTerreno, deGabinete, revs] = await Promise.all([porIndice(ALM4.mono, "proyectoId", proyectoId), porIndice(ALM4.gabinete, "proyectoId", proyectoId), porIndice(ALM4.revisiones, "proyectoId", proyectoId)]);
    const ultima = /* @__PURE__ */ new Map();
    for (const r of revs.filter(vivo3).sort((a, b) => a.creadoEn.localeCompare(b.creadoEn))) ultima.set(r.monografiaId, r);
    const terreno = new Map(deTerreno.filter(vivo3).map((m) => [m.id, m]));
    const gab = new Map(deGabinete.filter(vivo3).map((m) => [m.id, m]));
    const ids = /* @__PURE__ */ new Set([...terreno.keys(), ...gab.keys()]);
    return [...ids].map((id) => {
      const t = terreno.get(id) || null, g = gab.get(id) || null, r = ultima.get(id);
      return {
        id,
        ficha: g || t,
        terreno: t,
        gabinete: g,
        nuevaDeTerreno: !!(t && g && g.basadoEn && t.actualizadoEn > g.basadoEn),
        estado: r ? r.estado : t ? "enviada" : "borrador",
        observacion: r ? r.observacion : "",
        revisadoPor: r ? r.por : null,
        fechaEstado: r ? r.creadoEn : null
      };
    });
  }
  async function estadoMonografias(proyectoId) {
    return (await monografiasDeProyecto(proyectoId)).filter((x) => x.terreno).map((x) => ({ id: x.id, punto: x.ficha.puntoMedido || "", estado: x.estado, observacion: x.observacion, revisadoPor: x.revisadoPor, fecha: x.fechaEstado }));
  }
  async function publicarJornada(jornada, levantamientos, { proyectoId, personaId = persona2, nombreProyecto: nombreProyecto2 = "" } = {}) {
    var _a, _b;
    if (!jornada || !jornada.id) throw new Error("La jornada no tiene id.");
    if (!proyectoId) throw new Error("Falta el proyecto del Sistema.");
    const levs = [];
    let nFotos = 0;
    for (const l of levantamientos || []) {
      const puntos = [];
      for (const p of l.puntos || []) {
        const q = { ...p };
        if (esDataURL(p.foto)) {
          q.foto = { archivo: await guardarFoto(p.foto, { proyectoId, duenoTipo: "terreno_jornada", duenoId: jornada.id, personaId, nombreProyecto: nombreProyecto2, detalle: { tipo: "punto", jornadaId: jornada.id, punto: p.valores && (p.valores.nombre || p.valores.punto || p.valores.id) || "", lat: (_a = p.lat) != null ? _a : null, lng: (_b = p.lng) != null ? _b : null, hora: p.timestamp || "", autor: jornada.operador || "" } }) };
          nFotos++;
        }
        puntos.push(q);
      }
      const fotosReq = [];
      for (const f of l.fotosReq || []) {
        const g = { ...f };
        if (esDataURL(f.foto)) {
          g.foto = { archivo: await guardarFoto(f.foto, { proyectoId, duenoTipo: "terreno_jornada", duenoId: jornada.id, personaId, nombreProyecto: nombreProyecto2, detalle: { tipo: "detalle", jornadaId: jornada.id, leyenda: f.nombre || f.texto || "", hora: f.hora || "", autor: jornada.operador || "" } }) };
          nFotos++;
        }
        fotosReq.push(g);
      }
      levs.push({ ...l, puntos, fotosReq });
    }
    const previa = await obtener(ALM4.jornadas, jornada.id);
    const { lat, lng, ...resto } = jornada;
    await guardar(ALM4.jornadas, sello3({ ...resto, lat: lat != null ? lat : null, lng: lng != null ? lng : null, id: jornada.id, proyectoId, levantamientos: levs, publicadoEn: (/* @__PURE__ */ new Date()).toISOString(), creadoEn: previa ? previa.creadoEn : void 0 }, personaId));
    return { id: jornada.id, fotos: nFotos };
  }

  // modulos/gastos/modelo.js
  var CATEGORIAS2 = ["Combustible", "Alimentación", "Alojamiento", "Peajes", "Movilización", "Materiales", "Otros"];
  var TIPOS_ESTADO = ["enviada", "devuelta", "pagada"];
  var vivo4 = (r) => r && !r.eliminadoEn;
  var cronologico = (a, b) => (a.creadoEn || "").localeCompare(b.creadoEn || "") || (a.orden || 0) - (b.orden || 0);
  var suma = (gastos) => gastos.reduce((t, g) => t + (Number(g.monto) || 0), 0);
  function posiblesDuplicados(gasto, existentes) {
    return existentes.filter((g) => vivo4(g) && g.id !== gasto.id && g.personaId === gasto.personaId && g.fecha === gasto.fecha && Number(g.monto) === Number(gasto.monto));
  }
  function problemasGasto(g) {
    const p = [];
    if (!(Number(g.monto) > 0)) p.push("Falta el monto.");
    if (!CATEGORIAS2.includes(g.categoria)) p.push("Elige una categoría.");
    if (!g.fecha) p.push("Falta la fecha.");
    if (!g.proyectoId) p.push("Elige el proyecto (u «Oficina»).");
    if (!g.personaId) p.push("Elige quién eres arriba (persona).");
    if (g.sinBoleta ? !String(g.motivoSinBoleta || "").trim() : !g.archivoId && !g.tieneBoletaNueva) p.push("Agrega la foto de la boleta o marca «No tengo boleta» con el motivo.");
    return p;
  }
  var eventosDe = (eventos, rendicionId) => eventos.filter((e) => vivo4(e) && e.rendicionId === rendicionId).sort(cronologico);
  function estadoRendicion(eventosR) {
    const ult = eventosR.filter((e) => TIPOS_ESTADO.includes(e.tipo)).sort(cronologico).pop();
    return ult ? ult.tipo : "borrador";
  }
  function ultimo(eventosR, tipo) {
    return eventosR.filter((e) => e.tipo === tipo).sort(cronologico).pop() || null;
  }
  function gastoEditable(gasto, estadoDeSuRendicion) {
    return !gasto.rendicionId || estadoDeSuRendicion === "devuelta" || estadoDeSuRendicion === "borrador";
  }
  function numeroSiguiente(rendiciones, personaId) {
    return rendiciones.filter((r) => r.personaId === personaId).reduce((m, r) => Math.max(m, Number(r.numero) || 0), 0) + 1;
  }
  function libroCuenta({ rendiciones, gastos, eventos, personaId, proyectoId }) {
    const rs = rendiciones.filter((r) => vivo4(r) && r.personaId === personaId && r.proyectoId === proyectoId).sort((a, b) => (a.numero || 0) - (b.numero || 0));
    const gs = gastos.filter((g) => vivo4(g) && !g.personal && g.personaId === personaId && g.proyectoId === proyectoId);
    const deps = eventos.filter((e) => vivo4(e) && e.tipo === "deposito" && e.personaId === personaId && e.proyectoId === proyectoId).sort(cronologico);
    const info = rs.map((r) => {
      const ev = eventosDe(eventos, r.id);
      const env = ev.find((e) => e.tipo === "enviada");
      return { r, ev, estado: estadoRendicion(ev), envio: env ? env.fecha || env.creadoEn.slice(0, 10) : null, pago: ultimo(ev, "pagada") };
    });
    const asignados = new Map(info.map((x) => [x.r.id, []]));
    const delBorrador = [];
    for (const d of deps) {
      if (d.rendicionId && asignados.has(d.rendicionId)) {
        asignados.get(d.rendicionId).push(d);
        continue;
      }
      const destino = info.find((x) => x.envio && x.envio >= (d.fecha || "") && !(x.pago && (x.pago.creadoEn || "") < (d.creadoEn || "")));
      (destino ? asignados.get(destino.r.id) : delBorrador).push(d);
    }
    let arrastre = 0;
    const filas = {};
    for (const x of info) {
      const depositos = suma(asignados.get(x.r.id));
      const gastado = suma(gs.filter((g) => g.rendicionId === x.r.id));
      const fondo = arrastre + depositos;
      const saldo = fondo - gastado;
      const pagado = x.pago ? Number(x.pago.monto) || 0 : 0;
      const reintegro = x.pago ? Number(x.pago.reintegro) || 0 : 0;
      const despues = x.estado === "pagada" ? saldo + pagado - reintegro : Math.max(0, saldo);
      filas[x.r.id] = { rendicion: x.r, estado: x.estado, envio: x.envio, anterior: arrastre, depositos, listaDepositos: asignados.get(x.r.id), fondo, gastado, saldo, pagado, reintegro, arrastra: despues };
      arrastre = despues;
    }
    const gastosBorrador = gs.filter((g) => !g.rendicionId);
    const depB = suma(delBorrador);
    const gastadoB = suma(gastosBorrador);
    const borrador = { anterior: arrastre, depositos: depB, listaDepositos: delBorrador, fondo: arrastre + depB, gastado: gastadoB, saldo: arrastre + depB - gastadoB, gastos: gastosBorrador };
    return { filas, borrador, totalDepositos: suma(deps), totalGastado: suma(gs) };
  }
  function porCategoria(gastos) {
    const t = Object.fromEntries(CATEGORIAS2.map((c) => [c, 0]));
    for (const g of gastos) t[g.categoria] = (t[g.categoria] || 0) + (Number(g.monto) || 0);
    return CATEGORIAS2.map((c) => [c, t[c]]).filter(([, v]) => v);
  }
  var ordenGastos = (a, b) => (a.fecha || "").localeCompare(b.fecha || "") || (a.creadoEn || "").localeCompare(b.creadoEn || "");
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  var mesDe = (fecha) => String(fecha || "").slice(0, 7);
  function nombreMes2(mes) {
    const [a, m] = String(mes || "").split("-").map(Number);
    if (!a || !m || m < 1 || m > 12) return "";
    return `${MESES[m - 1][0].toUpperCase()}${MESES[m - 1].slice(1)} ${a}`;
  }
  function resumenMes({ mes, gastos, eventos, personaId = null, proyectoId = null }) {
    const filtro = (x) => vivo4(x) && (!personaId || x.personaId === personaId) && (!proyectoId || x.proyectoId === proyectoId);
    const gs = gastos.filter(filtro);
    const abonosTodos = eventos.filter((e) => filtro(e) && e.tipo === "deposito");
    const cobrables = gs.filter((g) => !g.personal);
    const ids = /* @__PURE__ */ new Set([
      ...cobrables.filter((g) => mesDe(g.fecha) === mes).map((g) => g.proyectoId),
      ...abonosTodos.filter((e) => mesDe(e.fecha) === mes).map((e) => e.proyectoId)
    ]);
    const proyectos = [...ids].filter(Boolean).map((pid) => {
      const g = cobrables.filter((x) => x.proyectoId === pid && mesDe(x.fecha) === mes).sort(ordenGastos);
      const a = abonosTodos.filter((x) => x.proyectoId === pid && mesDe(x.fecha) === mes).sort((x, y) => (x.fecha || "").localeCompare(y.fecha || ""));
      const gastado = suma(g), abonado = suma(a);
      const anterior = suma(cobrables.filter((x) => x.proyectoId === pid && mesDe(x.fecha) < mes)) - suma(abonosTodos.filter((x) => x.proyectoId === pid && mesDe(x.fecha) < mes));
      return { proyectoId: pid, gastos: g, abonos: a, gastado, abonado, porCobrar: gastado - abonado, anterior, acumulado: anterior + gastado - abonado, porCategoria: porCategoria(g) };
    }).sort((x, y) => y.gastado - x.gastado || String(x.proyectoId).localeCompare(String(y.proyectoId)));
    const personales = gs.filter((g) => g.personal && mesDe(g.fecha) === mes).sort(ordenGastos);
    const abonos = abonosTodos.filter((e) => mesDe(e.fecha) === mes).sort((x, y) => (x.fecha || "").localeCompare(y.fecha || ""));
    const t = (k) => proyectos.reduce((n, p) => n + p[k], 0);
    return { mes, proyectos, personales, abonos, totales: { gastado: t("gastado"), abonado: t("abonado"), porCobrar: t("porCobrar"), anterior: t("anterior"), acumulado: t("acumulado"), personal: suma(personales), nGastos: proyectos.reduce((n, p) => n + p.gastos.length, 0) } };
  }

  // modulos/gastos/datos.js
  var SCHEMA_VERSION4 = 1;
  var ALM5 = { gastos: "gastos_gastos", rendiciones: "gastos_rendiciones", eventos: "gastos_eventos" };
  var persona3 = null;
  function iniciarDatos4({ personaId = null } = {}) {
    registrarAlmacenes([
      { nombre: ALM5.gastos, indices: [["proyectoId", "proyectoId"], ["personaId", "personaId"], ["rendicionId", "rendicionId"]] },
      { nombre: ALM5.rendiciones, indices: [["proyectoId", "proyectoId"], ["personaId", "personaId"]] },
      { nombre: ALM5.eventos, indices: [["rendicionId", "rendicionId"]] }
    ]);
    persona3 = personaId;
  }
  function fijarPersona3(p) {
    persona3 = p;
  }
  var sello4 = (r) => sellar(r, { personaId: persona3, schemaVersion: SCHEMA_VERSION4 });
  var vivo5 = (r) => r && !r.eliminadoEn;
  async function cargarTodo() {
    const [gastos, rendiciones, eventos] = await Promise.all([todos(ALM5.gastos), todos(ALM5.rendiciones), todos(ALM5.eventos)]);
    return { gastos: gastos.filter(vivo5), rendiciones: rendiciones.filter(vivo5), eventos: eventos.filter(vivo5) };
  }
  async function guardarGasto(gasto, { archivo = null, carpeta = null } = {}) {
    const g = sello4({ ...gasto });
    delete g.tieneBoletaNueva;
    if (archivo) {
      const anterior = g.archivoId;
      const a = await guardarArchivo(archivo, { modulo: "gastos", duenoTipo: "gasto", duenoId: g.id, rol: "boleta", proyectoId: g.proyectoId, carpeta }, { personaId: persona3 });
      g.archivoId = a.id;
      if (anterior) await archivoAPapelera(anterior, { personaId: persona3 });
    }
    if (g.sinBoleta && g.archivoId) {
      await archivoAPapelera(g.archivoId, { personaId: persona3 });
      g.archivoId = null;
    }
    return guardar(ALM5.gastos, g);
  }
  async function gastoAPapelera(id) {
    return enviarAPapelera(ALM5.gastos, id, { personaId: persona3 });
  }
  async function restaurarGasto(id) {
    return restaurar(ALM5.gastos, id, { personaId: persona3 });
  }
  var evento = (datos, orden = 0) => ({ almacen: ALM5.eventos, registro: sello4({ fecha: hoyISO(), por: persona3, orden, ...datos }) });
  async function registrarDeposito({ personaId, proyectoId, monto, fecha = hoyISO(), rendicionId = null, nota = "", origen = "rrhh" }) {
    if (!personaId || !proyectoId) throw new Error("Elige la persona y el proyecto del abono.");
    if (!(monto > 0)) throw new Error("Falta el monto del abono.");
    await guardarVarios([evento({ tipo: "deposito", personaId, proyectoId, rendicionId, monto: Math.round(monto), fecha, nota, origen })]);
  }
  async function quitarDeposito(id) {
    return enviarAPapelera(ALM5.eventos, id, { personaId: persona3 });
  }
  async function restaurarDeposito(id) {
    return restaurar(ALM5.eventos, id, { personaId: persona3 });
  }

  // modulos/vuelos/datos.js
  var SCHEMA_VERSION5 = 2;
  var ALM6 = { planes: "vuelos_planes", drones: "vuelos_drones", avance: "vuelos_avance" };
  var persona4 = null;
  var sello5 = (r) => sellar(r, { personaId: persona4, schemaVersion: SCHEMA_VERSION5 });
  var vivo6 = (r) => !r.eliminadoEn;
  async function planesDeProyecto(proyectoId) {
    return (await porIndice(ALM6.planes, "proyectoId", proyectoId)).filter(vivo6);
  }
  async function obtenerPlan(id) {
    const p = await obtener(ALM6.planes, id);
    return p && vivo6(p) ? p : null;
  }
  async function guardarPlan2(plan) {
    return guardar(ALM6.planes, sello5({ ...plan }));
  }
  var nuevoId2 = () => globalThis.crypto && crypto.randomUUID ? crypto.randomUUID() : `av${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
  async function registrarAvance(r, { personaId = persona4, origen = "sistema" } = {}) {
    return guardar(ALM6.avance, sellar({ id: nuevoId2(), ...r, pct: Number(r.pct), alturaBase: r.alturaBase === "" || r.alturaBase == null ? null : Number(r.alturaBase), personaId: personaId || null, origen }, { personaId, schemaVersion: 1 }));
  }
  async function avanceDeHoja(hojaId) {
    return (await porIndice(ALM6.avance, "hojaId", hojaId)).filter(vivo6);
  }

  // modulos/vuelos/avance.js
  var PORCENTAJES = [25, 50, 75, 100];
  var posterior = (a, b) => a.fecha !== b.fecha ? a.fecha > b.fecha : String(a.creadoEn || "") > String(b.creadoEn || "");
  var r1 = (x) => Math.round(x * 10) / 10;
  function estadoSectores(sectores = [], eventos = []) {
    return sectores.map((s) => {
      const regs = eventos.filter((e) => e.sector === s.nombre && !e.eliminadoEn).sort((a, b) => posterior(a, b) ? -1 : 1);
      const ultimo2 = regs[0] || null;
      return { nombre: s.nombre, ha: Number(s.ha) || 0, pct: ultimo2 ? Math.max(0, Math.min(100, Number(ultimo2.pct) || 0)) : 0, ultimo: ultimo2, registros: regs };
    });
  }
  function totalesAvance(estado2 = []) {
    const n = estado2.length;
    const volados = r1(estado2.reduce((s, x) => s + x.pct / 100, 0));
    const ha = estado2.reduce((s, x) => s + x.ha, 0);
    const haVoladas = estado2.reduce((s, x) => s + x.ha * x.pct / 100, 0);
    const completos = estado2.filter((x) => x.pct >= 100).length;
    return { sectores: n, volados, completos, ha: r1(ha), haVoladas: r1(haVoladas), pct: ha ? Math.round(100 * haVoladas / ha) : n ? Math.round(100 * volados / n) : 0, terminado: n > 0 && completos === n };
  }
  function metaDelDia(programa = [], estado2 = [], hoy) {
    const pct = Object.fromEntries(estado2.map((x) => [x.nombre, x.pct]));
    const deHoy = programa.find((d) => d.fecha === hoy) || null;
    const atrasados = [...new Set(programa.filter((d) => d.fecha < hoy).flatMap((d) => d.sectores || []))].filter((nm) => {
      var _a;
      return ((_a = pct[nm]) != null ? _a : 0) < 100;
    });
    const listos = deHoy ? (deHoy.sectores || []).filter((nm) => {
      var _a;
      return ((_a = pct[nm]) != null ? _a : 0) >= 100;
    }) : [];
    return { hoy: deHoy ? { dia: deHoy.dia, sectores: deHoy.sectores || [], listos } : null, atrasados, cumplida: deHoy ? listos.length === (deHoy.sectores || []).length : null };
  }
  function problemaRegistro(r = {}) {
    if (!r.hojaId) return "Falta la hoja de vuelo.";
    if (!r.sector) return "Elige el sector.";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(r.fecha || ""))) return "Indica la fecha del vuelo.";
    const p = Number(r.pct);
    if (!(p >= 0 && p <= 100)) return "El porcentaje va de 0 a 100.";
    if (r.alturaBase !== "" && r.alturaBase != null && !(Number(r.alturaBase) >= 0 && Number(r.alturaBase) < 10)) return "La altura de la base va en metros (entre 0 y 10).";
    return "";
  }

  // modulos/vuelos/avance-datos.js
  var norm = (t) => String(t || "").trim().toLowerCase().replace(/\s+/g, " ");
  async function registrarAvanceSector(r, { personaId = null, nombrePersona = "", origen = "sistema" } = {}) {
    const problema = problemaRegistro(r);
    if (problema) throw new Error(problema);
    const hoja = await obtenerPlan(r.hojaId);
    if (!hoja) throw new Error("Esa hoja de vuelo no está en este equipo. Sincroniza con la nube del Sistema.");
    const registro = await registrarAvance({ ...r, proyectoId: hoja.proyectoId || null }, { personaId, origen });
    const sectores = hoja.resumen && hoja.resumen.listaSectores || [];
    const t = totalesAvance(estadoSectores(sectores, await avanceDeHoja(hoja.id)));
    if (t.terminado && hoja.estado !== "volada") await guardarPlan2({ ...hoja, estado: "volada" });
    let tramo = null;
    if (Number(r.pct) >= 100 && hoja.proyectoId) {
      try {
        const seg = await tramosDeProyecto(hoja.proyectoId);
        const t2 = seg && seg.areas.flatMap((a) => a.tramos).find((x) => norm(x.nombre) === norm(r.sector) || norm(x.n) === norm(r.sector));
        if (t2 && !t2.volado) {
          await marcarTramoVolado(hoja.proyectoId, t2.id, { fecha: r.fecha, por: nombrePersona, nota: `Sector ${r.sector} volado (avance)` });
          tramo = t2.nombre;
        }
      } catch {
      }
    }
    return { registro, totales: t, terminado: t.terminado, tramo };
  }

  // compartido/cronograma.js
  var genteDeProyecto = (p) => [...new Set([p.encargadoId, ...p.cuadrilla || []].filter(Boolean))];

  // compartido/plantillas-terreno.js
  var PLANTILLAS_BASE = [
    {
      "id": "aer",
      "nombre": "Dron — Aerofotogrametría",
      "items": [
        {
          "id": "aer1",
          "texto": "Verificar red de control existente (o definir la nueva)",
          "tipo": "check"
        },
        {
          "id": "aer2",
          "texto": "Instalar GPS/base en punto de vuelo",
          "tipo": "check"
        },
        {
          "id": "aer3",
          "texto": "Instalar marcas de vuelo",
          "tipo": "check"
        },
        {
          "id": "aer4",
          "texto": "Medir marcas de vuelo desde la red (coordenadas)",
          "tipo": "check"
        },
        {
          "id": "aer5",
          "texto": "Cargar plan de vuelo",
          "tipo": "check"
        },
        {
          "id": "aer6",
          "texto": "N° de vuelos realizados",
          "tipo": "numero"
        },
        {
          "id": "aer7",
          "texto": "N° de baterías usadas",
          "tipo": "numero"
        },
        {
          "id": "aer8",
          "texto": "Respaldar imágenes y datos PPK de la base",
          "tipo": "check"
        },
        {
          "id": "aer9",
          "texto": "Avance diario (ha cubiertas)",
          "tipo": "texto"
        }
      ]
    },
    {
      "id": "lid",
      "nombre": "Dron — LiDAR",
      "items": [
        {
          "id": "lid1",
          "texto": "Definir dónde se instala la base (según zona de vuelo)",
          "tipo": "check"
        },
        {
          "id": "lid2",
          "texto": "Instalar y verificar base GNSS",
          "tipo": "check"
        },
        {
          "id": "lid3",
          "texto": "Medir puntos de control en terreno (coordenadas)",
          "tipo": "check"
        },
        {
          "id": "lid4",
          "texto": "Cargar plan de vuelo",
          "tipo": "check"
        },
        {
          "id": "lid5",
          "texto": "N° de vuelos realizados",
          "tipo": "numero"
        },
        {
          "id": "lid6",
          "texto": "N° de baterías usadas",
          "tipo": "numero"
        },
        {
          "id": "lid7",
          "texto": "Respaldar datos LiDAR y PPK de la base",
          "tipo": "check"
        },
        {
          "id": "lid8",
          "texto": "Avance diario (ha / km cubiertos)",
          "tipo": "texto"
        }
      ]
    },
    {
      "id": "niv",
      "nombre": "Topografía — Nivelación (nivel topográfico)",
      "items": [
        {
          "id": "niv1",
          "texto": "Verificar BM de partida",
          "tipo": "check"
        },
        {
          "id": "niv2",
          "texto": "Elegir clase de nivelación",
          "tipo": "check"
        },
        {
          "id": "niv3",
          "texto": "Definir punto final / cierre",
          "tipo": "check"
        },
        {
          "id": "niv4",
          "texto": "N° de tramos nivelados",
          "tipo": "numero"
        },
        {
          "id": "niv5",
          "texto": "Cierre dentro de tolerancia",
          "tipo": "check"
        },
        {
          "id": "niv6",
          "texto": "Avance diario",
          "tipo": "texto"
        }
      ]
    },
    {
      "id": "est",
      "nombre": "Topografía — Levantamiento y poligonal (estación total)",
      "items": [
        {
          "id": "est1",
          "texto": "Verificar puntos de control (coordenadas y estado)",
          "tipo": "check"
        },
        {
          "id": "est2",
          "texto": "Instalar estación y calar (calaje + 2 comprobaciones)",
          "tipo": "check"
        },
        {
          "id": "est3",
          "texto": "N° de instalaciones realizadas",
          "tipo": "numero"
        },
        {
          "id": "est4",
          "texto": "Medir poligonal (ángulos y distancias, reiteraciones)",
          "tipo": "check"
        },
        {
          "id": "est5",
          "texto": "Levantar elementos del área",
          "tipo": "check"
        },
        {
          "id": "est6",
          "texto": "N° de puntos levantados",
          "tipo": "numero"
        },
        {
          "id": "est7",
          "texto": "Avance diario",
          "tipo": "texto"
        }
      ]
    },
    {
      "id": "rtk",
      "nombre": "Topografía — Levantamiento RTK (GNSS)",
      "items": [
        {
          "id": "rtk1",
          "texto": "Instalar / verificar base RTK",
          "tipo": "check"
        },
        {
          "id": "rtk2",
          "texto": "Comprobar en punto conocido",
          "tipo": "check"
        },
        {
          "id": "rtk3",
          "texto": "Levantar puntos del tramo",
          "tipo": "check"
        },
        {
          "id": "rtk4",
          "texto": "Fotografiar los puntos que lo requieran",
          "tipo": "check"
        },
        {
          "id": "rtk5",
          "texto": "N° de puntos levantados",
          "tipo": "numero"
        },
        {
          "id": "rtk6",
          "texto": "Avance diario",
          "tipo": "texto"
        }
      ]
    },
    {
      "id": "rep",
      "nombre": "Topografía — Replanteo",
      "items": [
        {
          "id": "rep1",
          "texto": "Verificar puntos de control",
          "tipo": "check"
        },
        {
          "id": "rep2",
          "texto": "Instalar estación o base y verificar",
          "tipo": "check"
        },
        {
          "id": "rep3",
          "texto": "Replantear puntos de diseño",
          "tipo": "check"
        },
        {
          "id": "rep4",
          "texto": "Verificar puntos replanteados",
          "tipo": "check"
        },
        {
          "id": "rep5",
          "texto": "N° de puntos replanteados",
          "tipo": "numero"
        },
        {
          "id": "rep6",
          "texto": "Avance diario",
          "tipo": "texto"
        }
      ]
    },
    {
      "id": "ees",
      "nombre": "Escaneo 3D — Estático (FARO)",
      "items": [
        {
          "id": "ees1",
          "texto": "Instalar dianas de control",
          "tipo": "check"
        },
        {
          "id": "ees2",
          "texto": "Medir dianas de control (coordenadas)",
          "tipo": "check"
        },
        {
          "id": "ees3",
          "texto": "Definir estaciones de escaneo",
          "tipo": "check"
        },
        {
          "id": "ees4",
          "texto": "N° de estaciones escaneadas",
          "tipo": "numero"
        },
        {
          "id": "ees5",
          "texto": "Registrar la nube (CloudCompare / RealWorks)",
          "tipo": "check"
        },
        {
          "id": "ees6",
          "texto": "Avance diario",
          "tipo": "texto"
        }
      ]
    },
    {
      "id": "esl",
      "nombre": "Escaneo 3D — Móvil (SLAM)",
      "items": [
        {
          "id": "esl1",
          "texto": "Instalar y medir puntos de control para el ajuste",
          "tipo": "check"
        },
        {
          "id": "esl2",
          "texto": "Planificar recorrido y cierres de lazo",
          "tipo": "check"
        },
        {
          "id": "esl3",
          "texto": "N° de recorridos realizados",
          "tipo": "numero"
        },
        {
          "id": "esl4",
          "texto": "Respaldar datos del equipo",
          "tipo": "check"
        },
        {
          "id": "esl5",
          "texto": "Avance diario",
          "tipo": "texto"
        }
      ]
    },
    {
      "id": "bat",
      "nombre": "Batimetría (bote)",
      "items": [
        {
          "id": "bat1",
          "texto": "Instalar base GNSS",
          "tipo": "check"
        },
        {
          "id": "bat2",
          "texto": "Medir pelos de agua (nivel del agua)",
          "tipo": "check"
        },
        {
          "id": "bat3",
          "texto": "Verificar ecosonda (velocidad del sonido / barra)",
          "tipo": "check"
        },
        {
          "id": "bat4",
          "texto": "Definir líneas de navegación",
          "tipo": "check"
        },
        {
          "id": "bat5",
          "texto": "Coordinar fecha y hora del vuelo dron",
          "tipo": "texto"
        },
        {
          "id": "bat6",
          "texto": "N° de líneas navegadas",
          "tipo": "numero"
        },
        {
          "id": "bat7",
          "texto": "Avance diario",
          "tipo": "texto"
        }
      ]
    },
    {
      "id": "red",
      "nombre": "Red geodésica — GNSS estático",
      "items": [
        {
          "id": "red1",
          "texto": "Tipo de red (nueva o amarrada a existente)",
          "tipo": "texto"
        },
        {
          "id": "red2",
          "texto": "Verificar puntos de amarre existentes",
          "tipo": "check"
        },
        {
          "id": "red3",
          "texto": "Materializar monumentos nuevos",
          "tipo": "check"
        },
        {
          "id": "red4",
          "texto": "N° de puntos ocupados",
          "tipo": "numero"
        },
        {
          "id": "red5",
          "texto": "Sesiones realizadas (horario y equipo)",
          "tipo": "texto"
        },
        {
          "id": "red6",
          "texto": "Avance diario",
          "tipo": "texto"
        }
      ]
    }
  ];
  var TOLERANCIA_BASE = { verdeMm: 2, amarilloMm: 10 };
  var CATASTRO_BASE = [
    "Poste: Material, Altura (m), Diámetro (cm)",
    "Cámara: Material, Largo (m), Ancho (m), Profundidad (m)",
    "Tapa: Material, Diámetro o lado (cm), Servicio",
    "Luminaria: Tipo de lámpara, Altura (m), N° de brazos",
    "Muro: Material, Largo (m), Alto (m), Espesor (cm)",
    "Señal: Código de señal, Altura (m)",
    "Árbol: Especie, Altura (m), DAP (cm)",
    "Válvula: Diámetro (mm), Servicio",
    "Otro: Material, Dimensiones"
  ].join("\n");
  var PLANTILLA_DE_TRABAJO = {
    "dron": "aer",
    "dron:aerofoto": "aer",
    "dron:lidar": "lid",
    "dron:termografia": null,
    "nivelacion": "niv",
    "nivelacion:simple": "niv",
    "nivelacion:cerrada": "niv",
    "gnss": "rtk",
    "gnss:rtk": "rtk",
    "gnss:estatico": "red",
    "gnss:red": "red",
    "estacion": "est",
    "estacion:levantamiento": "est",
    "estacion:poligonal": "est",
    "estacion:cubicacion": "est",
    "estacion:catastro": "est",
    "estacion:replanteo": "rep",
    "escaneo": "ees",
    "escaneo:estatico": "ees",
    "escaneo:slam": "esl",
    "batimetria": "bat",
    "batimetria:bote": "bat"
  };
  var INSTRUMENTOS_DE_CATEGORIA = {
    nivelacion: ["nivel"],
    gnss: ["gnss"],
    estacion: ["estacion"],
    escaneo: ["escaner"],
    batimetria: ["gnss"],
    dron: [],
    otro: []
  };
  var copia = (x) => JSON.parse(JSON.stringify(x));
  function configEfectiva(guardada) {
    const g = guardada || {};
    const plantillas = Array.isArray(g.plantillas) && g.plantillas.length ? g.plantillas : PLANTILLAS_BASE;
    return {
      plantillas: copia(plantillas),
      tolerancia: { ...TOLERANCIA_BASE, ...g.tolerancia || {} },
      catastro: String(g.catastro || "").trim() ? g.catastro : CATASTRO_BASE,
      desdeSistema: !!(g.plantillas || g.tolerancia || g.catastro),
      actualizadoEn: g.actualizadoEn || null
    };
  }
  function plantillasDeTrabajos({ categorias = [], detalles = [] } = {}, plantillas = PLANTILLAS_BASE) {
    const ids = [];
    const sumar = (id) => {
      if (id && !ids.includes(id)) ids.push(id);
    };
    const conDetalle = new Set(detalles.map((d) => d.split(":")[0]));
    for (const d of detalles) sumar(d in PLANTILLA_DE_TRABAJO ? PLANTILLA_DE_TRABAJO[d] : PLANTILLA_DE_TRABAJO[d.split(":")[0]]);
    for (const c of categorias) if (!conDetalle.has(c)) sumar(PLANTILLA_DE_TRABAJO[c]);
    return ids.map((id) => plantillas.find((p) => p.id === id)).filter(Boolean);
  }
  function instrumentosDeTrabajos({ categorias = [], detalles = [] } = {}) {
    const s = /* @__PURE__ */ new Set();
    for (const c of categorias) (INSTRUMENTOS_DE_CATEGORIA[c] || []).forEach((i) => s.add(i));
    if (detalles.includes("estacion:catastro")) s.add("catastro");
    return [...s];
  }

  // app/catalogo.js
  var CATEGORIAS_TRABAJO = [
    { k: "dron", t: "Dron", det: [["aerofoto", "Aerofotogrametría"], ["lidar", "LiDAR"], ["termografia", "Termografía"]] },
    { k: "nivelacion", t: "Nivelación", det: [["simple", "Simple"], ["cerrada", "Cerrada"]] },
    { k: "gnss", t: "GNSS", det: [["rtk", "RTK"], ["estatico", "Estático"], ["red", "Red geodésica"]] },
    { k: "estacion", t: "Estación total", det: [["levantamiento", "Levantamiento"], ["poligonal", "Poligonal"], ["replanteo", "Replanteo"], ["cubicacion", "Cubicación"], ["catastro", "Catastro"]] },
    { k: "escaneo", t: "Escaneos", det: [["estatico", "Estático (FARO)"], ["slam", "Móvil (SLAM)"]] },
    { k: "batimetria", t: "Batimetría", det: [["bote", "Con bote"]] },
    { k: "otro", t: "Otro", det: [["gpr", "GPR"], ["otro", "Otro"]], texto: true }
  ];
  var NOMBRE_CATEGORIA = Object.fromEntries(CATEGORIAS_TRABAJO.map((c) => [c.k, c.t]));
  var NOMBRE_DETALLE = Object.fromEntries(CATEGORIAS_TRABAJO.flatMap((c) => c.det.map(([d, t]) => [`${c.k}:${d}`, t])));
  var TIPO_ANTIGUO = {
    aerofoto: "dron:aerofoto",
    lidar: "dron:lidar",
    termografia: "dron:termografia",
    levantamiento: "estacion:levantamiento",
    rtk: "gnss:rtk",
    replanteo: "estacion:replanteo",
    cubicacion: "estacion:cubicacion",
    red: "gnss:red",
    escaneo: "escaneo:estatico",
    slam: "escaneo:slam",
    batimetria: "batimetria:bote",
    gpr: "otro:gpr"
  };
  function tiposDeProyecto(p) {
    const cats = /* @__PURE__ */ new Set();
    const det = new Set(p.tiposDetalle || []);
    for (const t of p.tiposTrabajo || []) {
      if (NOMBRE_CATEGORIA[t]) cats.add(t);
      else if (TIPO_ANTIGUO[t]) {
        const v = TIPO_ANTIGUO[t];
        cats.add(v.split(":")[0]);
        det.add(v);
      }
    }
    for (const d of det) cats.add(d.split(":")[0]);
    const orden = CATEGORIAS_TRABAJO.map((c) => c.k);
    return { categorias: [...cats].sort((a, b) => orden.indexOf(a) - orden.indexOf(b)), detalles: [...det] };
  }
  var ROLES_PERSONA = [
    ["encargado", "Encargado de terreno"],
    ["ayudante", "Ayudante"],
    ["rrhh", "Administración / RRHH"],
    ["dibujo", "Dibujo / gabinete"],
    ["direccion", "Jefatura / Dirección"]
  ];
  var NOMBRE_ROL_PERSONA = Object.fromEntries(ROLES_PERSONA);
  var ETAPAS_PROYECTO = [["terreno", "Terreno"], ["gabinete", "Proceso en gabinete"], ["entregables", "Entregables"], ["completado", "Completado"]];
  var NOMBRE_ETAPA_PROYECTO = Object.fromEntries(ETAPAS_PROYECTO);

  // modulos/administracion/modelo.js
  var TIPOS_BASE = [
    { id: "per-cedula", aplica: "persona", nombre: "Cédula de identidad", vence: true, obligatorio: true, orden: 1 },
    { id: "per-contrato", aplica: "persona", nombre: "Contrato de trabajo y anexos", vence: false, obligatorio: true, orden: 2 },
    { id: "per-titulo", aplica: "persona", nombre: "Título profesional o técnico", vence: false, obligatorio: false, orden: 3 },
    { id: "per-licencia", aplica: "persona", nombre: "Licencia de conducir", vence: true, obligatorio: false, orden: 4 },
    { id: "per-altura", aplica: "persona", nombre: "Examen de altura física", vence: true, obligatorio: false, orden: 5 },
    { id: "per-ocupacional", aplica: "persona", nombre: "Examen ocupacional", vence: true, obligatorio: false, orden: 6 },
    { id: "per-rpas", aplica: "persona", nombre: "Credencial de operador RPAS (DGAC)", vence: true, obligatorio: false, orden: 7 },
    { id: "per-manejo", aplica: "persona", nombre: "Curso de manejo defensivo", vence: true, obligatorio: false, orden: 8 },
    { id: "per-induccion", aplica: "persona", nombre: "Inducción de faena", vence: true, obligatorio: false, orden: 9 },
    // Vehículos: los 8 documentos que pide SUCAL para habilitar camionetas en Codelco (captura de Camilo, 13-nov-2026).
    { id: "veh-revision", aplica: "vehiculo", nombre: "Copia del certificado de revisión técnica o certificado de homologación", vence: true, obligatorio: true, orden: 1 },
    { id: "veh-permiso", aplica: "vehiculo", nombre: "Copia del permiso de circulación vigente", vence: true, obligatorio: true, orden: 2 },
    { id: "veh-seguro", aplica: "vehiculo", nombre: "Seguro obligatorio", vence: true, obligatorio: true, orden: 3 },
    { id: "veh-barras", aplica: "vehiculo", nombre: "Certificado de barras antivuelco o certificado de homologación de barras", vence: false, obligatorio: false, orden: 4 },
    { id: "veh-mantencion", aplica: "vehiculo", nombre: "Certificado de mantención", vence: false, obligatorio: true, orden: 5 },
    { id: "veh-malla", aplica: "vehiculo", nombre: "Certificado de malla o sistema de defensa externa", vence: false, obligatorio: false, orden: 6 },
    { id: "veh-gps", aplica: "vehiculo", nombre: "Certificado de instalación de GPS", vence: false, obligatorio: true, orden: 7 },
    { id: "veh-cunas", aplica: "vehiculo", nombre: "Certificado de cuñas", vence: false, obligatorio: true, orden: 8 }
  ];
  var MANDANTES_BASE = [
    {
      id: "man-codelco",
      nombre: "Codelco",
      plataforma: "SUCAL",
      alias: ["codelco", "radomiro tomic", "andina", "el teniente", "chuquicamata", "ministro hales", "salvador"],
      requisitosVehiculo: TIPOS_BASE.filter((t) => t.aplica === "vehiculo").map((t) => ({ tipoId: t.id, obligatorio: t.obligatorio })),
      requisitosPersona: [],
      notas: "Requisitos de vehículos según SUCAL. Los requisitos de personas se completan con la lista que pida la plataforma."
    }
  ];
  var TURNOS = [["5x2", "5×2 (lunes a viernes)"], ["4x3", "4×3"], ["7x7", "7×7"], ["10x10", "10×10"], ["14x14", "14×14"], ["otro", "Otro"]];
  var TIPOS_CONTRATO = [["indefinido", "Indefinido"], ["plazo_fijo", "Plazo fijo"], ["obra", "Por obra o faena"], ["honorarios", "Honorarios"]];
  var TIPOS_AUSENCIA = [["vacaciones", "Vacaciones"], ["permiso", "Permiso"], ["licencia", "Licencia médica"], ["descanso", "Descanso de turno"], ["otro", "Otro"]];
  var TIPOS_BIBLIOTECA = [["plantilla", "Plantilla oficial"], ["norma", "Norma"], ["mandante", "Especificación del mandante"], ["interno", "Procedimiento interno"], ["equipo", "Manual de equipo"]];
  var nombreDe = (lista) => Object.fromEntries(lista.map(([k, t]) => [k, t]));
  var NOMBRE_TURNO = nombreDe(TURNOS);
  var NOMBRE_CONTRATO = nombreDe(TIPOS_CONTRATO);
  var NOMBRE_AUSENCIA = nombreDe(TIPOS_AUSENCIA);
  var NOMBRE_BIBLIOTECA = nombreDe(TIPOS_BIBLIOTECA);

  // modulos/administracion/datos.js
  var SCHEMA_VERSION6 = 1;
  var ALM7 = {
    mandantes: "compartido_mandantes",
    tipos: "admin_tipos_doc",
    documentos: "admin_documentos",
    fichas: "admin_fichas",
    ausencias: "admin_ausencias",
    licitaciones: "admin_licitaciones",
    vehiculos: "admin_vehiculos",
    viajes: "admin_viajes",
    guias: "admin_guias",
    cotizaciones: "admin_cotizaciones",
    seguridad: "admin_seguridad",
    biblioteca: "admin_biblioteca",
    config: "admin_config"
  };
  var DEFINICIONES = [
    { nombre: ALM7.mandantes },
    { nombre: ALM7.tipos },
    { nombre: ALM7.documentos, indices: [["dueno", ["duenoTipo", "duenoId"]]] },
    { nombre: ALM7.fichas },
    { nombre: ALM7.ausencias, indices: [["personaId", "personaId"]] },
    { nombre: ALM7.licitaciones },
    { nombre: ALM7.vehiculos },
    { nombre: ALM7.viajes, indices: [["proyectoId", "proyectoId"]] },
    { nombre: ALM7.guias, indices: [["proyectoId", "proyectoId"]] },
    { nombre: ALM7.cotizaciones },
    { nombre: ALM7.seguridad, indices: [["proyectoId", "proyectoId"]] },
    { nombre: ALM7.biblioteca },
    { nombre: ALM7.config }
  ];
  var persona5 = null;
  function fijarPersona4(p) {
    persona5 = p;
  }
  var sello6 = (r) => sellar(r, { personaId: persona5, schemaVersion: SCHEMA_VERSION6 });
  async function guardarRegistro(almacen, datos) {
    const previo = datos.id ? await obtener(almacen, datos.id) : null;
    return guardar(almacen, sello6({ ...previo || {}, ...datos }));
  }

  // modulos/gastos/lector.js
  function importesEn(t) {
    const re = /\d{1,3}(?:[.,]\s?\d{3})+|\d{3,}/g, out = [];
    let m;
    while (m = re.exec(String(t))) {
      const n = parseInt(m[0].replace(/[.,\s]/g, ""), 10);
      if (n >= 100 && n < 5e6) out.push(n);
    }
    return out;
  }
  function montoDeTexto(t) {
    const m = String(t).match(/\d{1,3}(?:[.,]\s?\d{3})+|\d{2,}/g);
    if (!m) return null;
    for (const x of m) {
      const n = parseInt(x.replace(/[.,\s]/g, ""), 10);
      if (n > 0 && n < 5e7) return n;
    }
    return null;
  }
  function fechaDeTexto(t) {
    let m, y, mo, d;
    if (m = t.match(/(\d{4})\s*[-\/.]\s*(\d{1,2})\s*[-\/.]\s*(\d{1,2})/)) {
      y = +m[1];
      mo = +m[2];
      d = +m[3];
    } else if (m = t.match(/(\d{1,2})\s*[-\/.]\s*(\d{1,2})\s*[-\/.]\s*(\d{4})/)) {
      d = +m[1];
      mo = +m[2];
      y = +m[3];
    } else if (m = t.match(/(\d{1,2})\s*[-\/.]\s*(\d{1,2})\s*[-\/.]\s*(\d{2})\b/)) {
      d = +m[1];
      mo = +m[2];
      y = 2e3 + +m[3];
    } else return null;
    if (y < 2020 || y > 2040 || mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    return `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }
  function detectarMonto(lineas) {
    const CLAVES2 = [[/total\s*a\s*pagar/i, 4], [/\btotal\b/i, 3], [/monto/i, 2], [/a\s*pagar|importe/i, 2]];
    const MALAS = /sub\s*-?\s*total|neto|\biva\b|iev|fepp|\bief\b|descuent|impuesto|propina|vuelto|afecto|exento|cant\b|unit/i;
    let mejor = null;
    lineas.forEach((l, i) => {
      let sc = 0;
      for (const [re, p] of CLAVES2) if (re.test(l)) sc = Math.max(sc, p);
      if (!sc || MALAS.test(l)) return;
      let am = importesEn(l);
      if (!am.length && lineas[i + 1]) am = importesEn(lineas[i + 1]);
      if (!am.length) return;
      if (!mejor || sc >= mejor.sc) mejor = { sc, n: am[am.length - 1] };
    });
    if (!mejor) lineas.forEach((l) => {
      if (MALAS.test(l)) return;
      for (const v of importesEn(l).filter((x) => x >= 500)) if (!mejor || v > mejor.n) mejor = { sc: 0, n: v };
    });
    return mejor ? mejor.n : null;
  }
  function detectarFecha(lineas) {
    const orden = [...lineas.keys()].filter((i) => /fecha/i.test(lineas[i])).concat([...lineas.keys()].filter((i) => !/fecha/i.test(lineas[i])));
    for (const i of orden) {
      const f = fechaDeTexto(lineas[i]);
      if (f) return f;
    }
    return null;
  }
  function detectarComercio(L) {
    const SALTAR = /^(rut|r\.?\s?u\.?\s?t|boleta|factura|nro|n[°º]|fecha|hora|v[aá]lido|compra|getnet|sii|www|http|tel|fono|direcc|giro|comuna|sucursal|cliente|se[ñn]ores|vendedor|caja|pos|trans|recibo|venta|descripci|producto|total|timbre|aprobaci|tarjeta|monto|comprobaci|pin\b|voucher|copia|cliente|aprobado|d[eé]bito|cr[eé]dito)/i;
    const letras = (t) => (t.match(/[A-Za-zÁÉÍÓÚÑáéíóúñ]/g) || []).length;
    for (let i = 0; i < Math.min(L.length, 25); i++) {
      const m = L[i].match(/r\.?\s?social\s*[:;\-]?\s*(.{5,})/i);
      if (m) return m[1].trim();
    }
    for (let i = 1; i < Math.min(L.length, 14); i++) {
      if (/^\s*\d{1,2}\.?\d{3}\.?\d{3}\s*[-–—]?\s*[\dkK]\s*$/.test(L[i])) {
        const p = L[i - 1].trim();
        if (p.length >= 4 && p.length <= 32 && letras(p) / p.length > 0.7 && !SALTAR.test(p)) return p;
      }
    }
    for (let i = 0; i < Math.min(L.length, 14); i++) {
      const t = L[i].trim();
      if (t.length >= 5 && letras(t) >= 5 && letras(t) / t.length > 0.6 && !SALTAR.test(t)) return t;
    }
    return null;
  }
  function detectarCategoria(texto) {
    const comb = /diesel|di[eé]sel|bencina|combustible|adblue|copec|petrobras|shell\b|enex|gasolin/i;
    if (comb.test(texto)) return "Combustible";
    if (/hotel|hostal|hosteria|hosped|residencial|caba[ñn]a|alojamiento|airbnb/i.test(texto)) return "Alojamiento";
    if (/sandwich|s[aá]ndwich|empanada|restaur|caf[eé]|pizza|burger|almuerzo|pedidosya|panader|minimarket|supermerc|bebida|cevicher|comida|kiosco|market/i.test(texto)) return "Alimentación";
    if (/peaje|televia|p[oó]rtico/i.test(texto)) return "Peajes";
    if (/estacionamiento|taxi|uber|cabify|pasaje|bus\b|metro/i.test(texto)) return "Movilización";
    if (/ferreter|sodimac|easy\b|construmart|materiales|herramienta/i.test(texto)) return "Materiales";
    return null;
  }
  function interpretarBoleta(lineas) {
    const L = lineas.map((x) => String(x).trim()).filter(Boolean);
    const cat = detectarCategoria(L.join("\n"));
    return { lineas: L, monto: detectarMonto(L), fecha: detectarFecha(L), comercio: (detectarComercio(L) || "").slice(0, 60) || null, categoria: CATEGORIAS2.includes(cat) ? cat : null };
  }
  async function prepararFoto(archivo) {
    const bmp = await createImageBitmap(archivo, { imageOrientation: "from-image" }).catch(() => new Promise((res, rej) => {
      const u = URL.createObjectURL(archivo), i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = u;
    }));
    const w = bmp.width, h = bmp.height, largo = Math.max(w, h);
    const k = largo > 2e3 ? 2e3 / largo : largo < 1400 ? 1600 / largo : 1;
    const W = Math.round(w * k), H = Math.round(h * k);
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const x = c.getContext("2d");
    x.drawImage(bmp, 0, 0, W, H);
    const vista = c.toDataURL("image/jpeg", 0.78);
    const id = x.getImageData(0, 0, W, H), d = id.data, hist = new Uint32Array(256);
    for (let i = 0; i < d.length; i += 4) {
      const g = (d[i] * 299 + d[i + 1] * 587 + d[i + 2] * 114) / 1e3 | 0;
      d[i] = d[i + 1] = d[i + 2] = g;
      hist[g]++;
    }
    const tot = W * H;
    let acc = 0, lo = 0, hi = 255;
    for (let i = 0; i < 256; i++) {
      acc += hist[i];
      if (acc > tot * 0.01) {
        lo = i;
        break;
      }
    }
    acc = 0;
    for (let i = 255; i >= 0; i--) {
      acc += hist[i];
      if (acc > tot * 0.01) {
        hi = i;
        break;
      }
    }
    if (hi - lo < 40) {
      lo = 0;
      hi = 255;
    }
    const sc = 255 / (hi - lo);
    for (let i = 0; i < d.length; i += 4) {
      const g = Math.max(0, Math.min(255, (d[i] - lo) * sc));
      d[i] = d[i + 1] = d[i + 2] = g;
    }
    x.putImageData(id, 0, 0);
    return { lienzo: c, vista, W, H };
  }
  var trabajador = null;
  var base = "";
  var progreso = null;
  function cargarScriptOcr(url) {
    return new Promise((res, rej) => {
      if (globalThis.Tesseract) return res();
      const s = document.createElement("script");
      s.src = url;
      s.onload = res;
      s.onerror = () => rej(new Error("No se pudo cargar el lector de boletas."));
      document.head.appendChild(s);
    });
  }
  async function obtenerTrabajador(carpeta) {
    if (trabajador && base === carpeta) return trabajador;
    base = carpeta;
    const abs = new URL(carpeta, document.baseURI).href;
    trabajador = (async () => {
      await cargarScriptOcr(abs + "tesseract.min.js");
      const w = await globalThis.Tesseract.createWorker("spa", 1, {
        workerPath: abs + "worker.min.js",
        corePath: abs + "core",
        langPath: abs + "lang",
        gzip: true,
        workerBlobURL: false,
        cacheMethod: "none",
        logger: (m) => {
          if (progreso) progreso(m);
        }
      });
      await w.setParameters({ preserve_interword_spaces: "1" });
      return w;
    })().catch((e) => {
      trabajador = null;
      throw e;
    });
    return trabajador;
  }
  function palabrasDe(data) {
    const palabras = [];
    (data.lines || []).forEach((ln) => (ln.words || []).forEach((w) => {
      const t = (w.text || "").trim();
      if (t && w.bbox) palabras.push({ text: t, x0: w.bbox.x0, y0: w.bbox.y0, x1: w.bbox.x1, y1: w.bbox.y1, conf: w.confidence });
    }));
    const orden = palabras.map((_, i) => i).sort((a, b) => palabras[a].y0 + palabras[a].y1 - (palabras[b].y0 + palabras[b].y1));
    const grupos = [];
    let cur = null;
    for (const i of orden) {
      const w = palabras[i], cy = (w.y0 + w.y1) / 2, h = w.y1 - w.y0;
      if (cur && Math.abs(cy - cur.cy) < Math.max(h, cur.h) * 0.6) {
        cur.ids.push(i);
        cur.cy = (cur.cy * (cur.ids.length - 1) + cy) / cur.ids.length;
        cur.h = Math.max(cur.h, h);
      } else {
        cur = { ids: [i], cy, h };
        grupos.push(cur);
      }
    }
    const lineas = grupos.map((g) => {
      g.ids.sort((a, b) => palabras[a].x0 - palabras[b].x0);
      return g.ids;
    });
    return { palabras, lineas };
  }
  var buenas = (pal) => pal.filter((w) => w.conf > 70 && /[A-Za-z0-9]{3,}/.test(w.text)).length;
  var textoLinea = (pal, ids) => ids.map((i) => pal[i].text).join(" ");
  function marcasIniciales(pal, lineasIdx, r) {
    const sel = { monto: [], fecha: [], comercio: [], nota: [] };
    if (r.monto != null) {
      let mejor = null;
      lineasIdx.forEach((ids) => ids.forEach((i) => {
        if (importesEn(pal[i].text).includes(r.monto) && montoDeTexto(pal[i].text) === r.monto) {
          const total = /otal|monto|pagar/i.test(textoLinea(pal, ids));
          if (!mejor || total || !mejor.total) mejor = { i, total };
        }
      }));
      if (mejor) sel.monto = [mejor.i];
    }
    if (r.fecha) {
      const i = pal.findIndex((w) => fechaDeTexto(w.text) === r.fecha);
      if (i >= 0) sel.fecha = [i];
    }
    if (r.comercio) {
      const ids = lineasIdx.find((l) => textoLinea(pal, l).trim().slice(0, 60) === r.comercio);
      if (ids) sel.comercio = ids.slice();
    }
    return sel;
  }
  async function leerBoleta(archivo, { carpeta = "vendor/ocr/", onProgreso = null } = {}) {
    progreso = (m) => {
      if (!onProgreso) return;
      if (m.status === "recognizing text") onProgreso(`Leyendo la boleta… ${Math.round(m.progress * 100)}%`, m.progress);
      else if (/loading|initializ/.test(m.status || "")) onProgreso("Preparando el lector (solo la primera vez)…", m.progress || 0);
    };
    if (onProgreso) onProgreso("Preparando la foto…", null);
    const { lienzo, vista, W, H } = await prepararFoto(archivo);
    const w = await obtenerTrabajador(carpeta);
    let { palabras, lineas } = palabrasDe((await w.recognize(lienzo)).data);
    let r = interpretarBoleta(lineas.map((l) => textoLinea(palabras, l)));
    if (r.monto == null) {
      if (onProgreso) onProgreso("Probando otra forma de leer…", 0.5);
      await w.setParameters({ tessedit_pageseg_mode: "11" });
      const d2 = palabrasDe((await w.recognize(lienzo)).data);
      await w.setParameters({ tessedit_pageseg_mode: "6" });
      const r2 = interpretarBoleta(d2.lineas.map((l) => textoLinea(d2.palabras, l)));
      if (r2.monto != null || buenas(d2.palabras) > buenas(palabras)) {
        r = r2;
        palabras = d2.palabras;
        lineas = d2.lineas;
      }
    }
    if (onProgreso) onProgreso("", null);
    return { ...r, palabras, lineasIdx: lineas, W, H, vista, sel: marcasIniciales(palabras, lineas, r) };
  }
  var ESTILO = `.lb-lect{margin:.5rem 0;padding:.6rem .7rem;border:1px solid rgba(127,127,127,.35);border-radius:10px;font-size:.9rem;line-height:1.35}
.lb-lect p{margin:.15rem 0}.lb-ayuda{opacity:.75;font-size:.85rem}
.lb-seg{display:flex;gap:.4rem;flex-wrap:wrap;margin:.5rem 0}
.lb-seg button{font:inherit;font-size:.85rem;font-weight:600;display:flex;gap:.4rem;align-items:center;padding:.3rem .7rem;border-radius:999px;border:1px solid rgba(127,127,127,.5);background:transparent;color:inherit;cursor:pointer}
.lb-seg button i{width:.6rem;height:.6rem;border-radius:50%;display:inline-block}
.lb-seg button.on{border-width:2px;background:rgba(127,127,127,.14)}
.lb-foto{position:relative;overflow:auto;max-height:62vh;border:1px solid rgba(127,127,127,.35);border-radius:10px;background:rgba(127,127,127,.06)}
.lb-stage{position:relative;width:100%}
.lb-stage img{display:block;width:100%;height:auto;user-select:none;-webkit-user-drag:none;pointer-events:none}
.lb-w{position:absolute;margin:0;padding:0;border:1px solid transparent;border-radius:3px;background:transparent;cursor:pointer;min-width:6px;min-height:6px}
.lb-foto.rec .lb-w{border-color:rgba(31,78,121,.4)}
.lb-w.s-monto{background:rgba(31,150,90,.38);border-color:#1f8f5a}
.lb-w.s-fecha{background:rgba(40,110,200,.38);border-color:#286ec8}
.lb-w.s-comercio{background:rgba(150,70,190,.36);border-color:#9646be}
.lb-w.s-nota{background:rgba(210,140,0,.38);border-color:#d28c00}
.lb-tools{display:flex;gap:.4rem;align-items:center;flex-wrap:wrap;margin-top:.5rem;font-size:.85rem}
.lb-tools button{font:inherit;padding:.2rem .65rem;border-radius:8px;border:1px solid rgba(127,127,127,.5);background:transparent;color:inherit;cursor:pointer}
.lb-tools label{margin-left:auto;display:flex;gap:.35rem;align-items:center;cursor:pointer}`;
  var CAMPOS = { monto: ["Monto", false, "#1f8f5a"], fecha: ["Fecha", false, "#286ec8"], comercio: ["Comercio", true, "#9646be"], nota: ["Nota", true, "#d28c00"] };
  async function pintarLectura(zona, archivo, { aplicar, vacio: vacio2 = () => true, ocultar = null, cambiar = null, carpeta = "vendor/ocr/", leer: leer2 = leerBoleta } = {}) {
    var _a, _b, _c;
    if (!zona) return null;
    if (!document.getElementById("lb-estilo")) {
      const s = document.createElement("style");
      s.id = "lb-estilo";
      s.textContent = ESTILO;
      document.head.appendChild(s);
    }
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    zona.innerHTML = "";
    if (ocultar) ocultar.hidden = false;
    if (!archivo || !/^image\//.test(archivo.type || "")) return null;
    const marca = Symbol("lectura");
    zona._lectura = marca;
    const mensaje = (txt) => {
      if (zona._lectura === marca) zona.innerHTML = `<div class="lb-lect"><p class="lb-est" role="status">${esc(txt)}</p></div>`;
    };
    mensaje("Leyendo la boleta… (la primera vez demora un poco más)");
    let r;
    try {
      r = await leer2(archivo, { carpeta, onProgreso: (t) => {
        if (t) mensaje(t);
      } });
    } catch (e) {
      console.warn("Lectura de boleta:", e);
      mensaje("No pude leer la boleta. Escribe los datos a mano.");
      return null;
    }
    if (zona._lectura !== marca) return r;
    const puestos = [];
    if (r.monto != null && vacio2("monto")) {
      aplicar("monto", r.monto);
      puestos.push("monto");
    }
    if (r.fecha && vacio2("fecha")) {
      aplicar("fecha", r.fecha);
      puestos.push("fecha");
    }
    if (r.comercio && vacio2("comercio")) {
      aplicar("comercio", r.comercio);
      puestos.push("comercio");
    }
    if (r.categoria && vacio2("categoria")) {
      aplicar("categoria", r.categoria);
      puestos.push("categoría");
    }
    const resumen2 = puestos.length ? `Leí de la boleta: ${puestos.join(", ")}. Revísalo antes de guardar.` : r.palabras && r.palabras.length ? "Leí texto pero no pude estar seguro de los datos. Elígelos tocando la foto." : "No encontré texto en la foto. Escribe los datos a mano.";
    if (!r.palabras || !r.palabras.length || !r.vista) {
      mensaje(resumen2);
      return r;
    }
    const sel = { monto: [...((_a = r.sel) == null ? void 0 : _a.monto) || []], fecha: [...((_b = r.sel) == null ? void 0 : _b.fecha) || []], comercio: [...((_c = r.sel) == null ? void 0 : _c.comercio) || []], nota: [] };
    let activo2 = "monto", zoom = 1;
    zona.innerHTML = `<div class="lb-lect"><p class="lb-est" role="status">${esc(resumen2)}</p>
    <p class="lb-ayuda">Elige qué quieres llenar y toca las palabras de la foto. Si las letras son chicas, acerca con +.</p>
    <div class="lb-seg">${Object.entries(CAMPOS).map(([k, [n, , c]]) => `<button type="button" data-f="${k}"><i style="background:${c}"></i>${n}</button>`).join("")}</div>
    <div class="lb-foto rec"><div class="lb-stage"><img alt="Boleta" src="${r.vista}"></div></div>
    <div class="lb-tools"><button type="button" data-z="-" aria-label="Alejar">−</button><button type="button" data-z="+" aria-label="Acercar">+</button><span data-zt>100%</span>${cambiar ? '<button type="button" data-cambiar>Cambiar foto</button>' : ""}<label><input type="checkbox" checked data-rec> Ver recuadros</label></div></div>`;
    if (ocultar) ocultar.hidden = true;
    const stage = zona.querySelector(".lb-stage"), foto = zona.querySelector(".lb-foto");
    const frag = document.createDocumentFragment();
    r.palabras.forEach((w, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "lb-w";
      b.dataset.i = i;
      b.title = w.text;
      b.setAttribute("aria-label", w.text);
      b.style.left = w.x0 / r.W * 100 + "%";
      b.style.top = w.y0 / r.H * 100 + "%";
      b.style.width = (w.x1 - w.x0) / r.W * 100 + "%";
      b.style.height = (w.y1 - w.y0) / r.H * 100 + "%";
      frag.appendChild(b);
    });
    stage.appendChild(frag);
    const nodos = stage.querySelectorAll(".lb-w");
    const pintarSel = () => {
      nodos.forEach((n) => {
        n.className = "lb-w";
      });
      for (const k of Object.keys(sel)) sel[k].forEach((i) => {
        if (nodos[i]) nodos[i].className = `lb-w s-${k}`;
      });
      zona.querySelectorAll(".lb-seg button").forEach((b) => b.classList.toggle("on", b.dataset.f === activo2));
    };
    const llenar = (k) => {
      const txt = [...sel[k]].sort((a, b) => a - b).map((i) => r.palabras[i].text).join(" ");
      if (!sel[k].length) return;
      if (k === "monto") {
        const n = montoDeTexto(txt);
        if (n) aplicar("monto", n);
      } else if (k === "fecha") {
        const f = fechaDeTexto(txt);
        if (f) aplicar("fecha", f);
      } else aplicar(k, txt.slice(0, k === "comercio" ? 60 : 200));
    };
    stage.addEventListener("click", (ev) => {
      const b = ev.target.closest(".lb-w");
      if (!b) return;
      const i = +b.dataset.i, cur = sel[activo2], pos = cur.indexOf(i);
      for (const o of Object.keys(sel)) if (o !== activo2) {
        const p = sel[o].indexOf(i);
        if (p >= 0) sel[o].splice(p, 1);
      }
      if (pos >= 0) cur.splice(pos, 1);
      else if (CAMPOS[activo2][1]) cur.push(i);
      else sel[activo2] = [i];
      llenar(activo2);
      pintarSel();
    });
    zona.querySelector(".lb-seg").addEventListener("click", (ev) => {
      const b = ev.target.closest("button");
      if (b) {
        activo2 = b.dataset.f;
        pintarSel();
      }
    });
    const aplicarZoom = () => {
      stage.style.width = zoom * 100 + "%";
      zona.querySelector("[data-zt]").textContent = Math.round(zoom * 100) + "%";
    };
    zona.querySelector(".lb-tools").addEventListener("click", (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      if (b.dataset.z) {
        zoom = Math.max(1, Math.min(4, zoom + (b.dataset.z === "+" ? 0.5 : -0.5)));
        aplicarZoom();
      } else if (b.hasAttribute("data-cambiar") && cambiar) cambiar();
    });
    zona.querySelector("[data-rec]").addEventListener("change", (ev) => foto.classList.toggle("rec", ev.target.checked));
    pintarSel();
    return r;
  }

  // app/conexion-terreno.js
  var VERSION = "1.10 (Sistema v0.28)";
  var CLAVE_PERSONA = "sistema_conexion_persona";
  var CLAVE_CARPETA = "sistema_conexion_carpeta";
  var CLAVE_CODIGO = "sistema_conexion_codigo";
  var leer = (k) => {
    try {
      return JSON.parse(localStorage.getItem(k) || "null");
    } catch {
      return null;
    }
  };
  var escribir = (k, v) => {
    try {
      v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v));
    } catch {
    }
  };
  var codigoPendiente = null;
  var fijarCodigo = (c) => {
    codigoPendiente = c || null;
    escribir(CLAVE_CODIGO, codigoPendiente);
  };
  var oyentesDatos2 = /* @__PURE__ */ new Set();
  var oyentesVinculo = /* @__PURE__ */ new Set();
  var escuchando = false;
  async function intentarCodigoPendiente() {
    if (!codigoPendiente || persona6()) return null;
    try {
      const p = await vincular(codigoPendiente);
      if (p) for (const fn of oyentesVinculo) {
        try {
          fn(p);
        } catch (e) {
          console.warn(e);
        }
      }
      return p;
    } catch (e) {
      console.warn(e);
      return null;
    }
  }
  function iniciar4({ clienteId } = {}) {
    const p = persona6();
    iniciar2({ personaId: p ? p.id : null });
    iniciar3({ personaId: p ? p.id : null });
    iniciarDatos3({ personaId: p ? p.id : null });
    iniciarDatos4({ personaId: p ? p.id : null });
    fijarPersona4(p ? p.id : null);
    configurar({ clienteId: clienteId || void 0 });
    iniciar();
    codigoPendiente = leer(CLAVE_CODIGO);
    if (!escuchando) {
      escuchando = true;
      alDatosRemotos(async (...a) => {
        await intentarCodigoPendiente();
        for (const fn of oyentesDatos2) {
          try {
            await fn(...a);
          } catch (e) {
            console.warn(e);
          }
        }
      });
    }
    try {
      const u = new URL(location.href);
      const carpeta = u.searchParams.get("carpeta");
      if (carpeta) {
        escribir(CLAVE_CARPETA, carpeta);
        u.searchParams.delete("carpeta");
      }
      const m = /vincular=([A-Za-z0-9]{4,12})/.exec(u.hash);
      if (m) {
        fijarCodigo(m[1].toUpperCase());
        u.hash = u.hash.replace(/&?vincular=[A-Za-z0-9]+/, "").replace(/^#$/, "");
      }
      if (carpeta || m) history.replaceState(null, "", u.pathname + u.search + u.hash);
    } catch {
    }
    if (p && codigoPendiente) fijarCodigo(null);
    else if (codigoPendiente) intentarCodigoPendiente();
    return { persona: p, codigoPendiente, carpetaPendiente: leer(CLAVE_CARPETA) && !estado().carpetaId ? leer(CLAVE_CARPETA) : null };
  }
  function persona6() {
    return leer(CLAVE_PERSONA);
  }
  async function vincular(codigo) {
    const c = String(codigo || "").trim().toUpperCase();
    if (!c) return null;
    const p = (await listarPersonas()).find((x) => String(x.codigoVinculo || "").toUpperCase() === c);
    if (!p) return null;
    const datos = { id: p.id, nombre: p.nombre, cargo: p.cargo || "" };
    escribir(CLAVE_PERSONA, datos);
    iniciar2({ personaId: p.id });
    iniciar3({ personaId: p.id });
    iniciarDatos3({ personaId: p.id });
    fijarPersona3(p.id);
    fijarPersona4(p.id);
    fijarCodigo(null);
    return datos;
  }
  async function miModo() {
    const p = persona6();
    if (!p) return { modo: "completo", roles: [] };
    const f = (await listarPersonas()).find((x) => x.id === p.id) || {};
    const roles = f.roles || [];
    return { modo: roles.includes("ayudante") && !roles.includes("encargado") ? "simple" : "completo", roles };
  }
  async function companerosDeProyecto(proyectoId) {
    const pr = await obtenerProyecto(proyectoId);
    if (!pr) return [];
    const ids = genteDeProyecto(pr), personas = await listarPersonas();
    return ids.map((id) => personas.find((x) => x.id === id)).filter(Boolean).map((x) => ({ id: x.id, nombre: x.nombre }));
  }
  async function registrarCharla({ proyectoId, tema, asistentes = [], otros = [], fecha = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) }) {
    yo();
    if (!proyectoId) throw new Error("Falta el proyecto");
    if (!String(tema || "").trim()) throw new Error("Falta el tema de la charla");
    return guardarRegistro(ALM7.seguridad, { proyectoId, tipo: "charla", fecha, tema: String(tema).trim(), asistentes, otros: otros.map((s) => String(s).trim()).filter(Boolean), origen: "terreno" });
  }
  function desvincular() {
    escribir(CLAVE_PERSONA, null);
    fijarCodigo(null);
  }
  var alVincular = (fn) => {
    oyentesVinculo.add(fn);
    return () => oyentesVinculo.delete(fn);
  };
  async function explicarVinculo(codigo = codigoPendiente) {
    if (persona6()) return "";
    let n = 0;
    try {
      n = (await listarPersonas()).length;
    } catch {
    }
    const c = String(codigo || "").trim().toUpperCase();
    if (!n) return estado().conectado ? "Todavía no llegan las personas del Sistema. Espera a que termine la sincronización; el teléfono se vincula solo." : "Conecta la nube del Sistema (Google) para terminar de vincular: las personas vienen desde ahí.";
    if (!c) return "Escribe el código de 6 letras que muestra el Sistema en Configuración (botón de engranaje) → Vinculación con la app de Terreno.";
    return `El código ${c} no está entre las personas del Sistema. Revisa que sea el vigente (Configuración → Vinculación con la app de Terreno) y sincroniza de nuevo.`;
  }
  var yo = () => {
    const p = persona6();
    if (!p) throw new Error("Primero vincula el teléfono a una persona.");
    return p;
  };
  async function misProyectos() {
    const p = yo();
    return (await listarProyectos()).filter((x) => x.id !== OFICINA_ID && x.estado !== "cerrado" && genteDeProyecto(x).includes(p.id)).map((x) => ({ id: x.id, nombre: x.nombre, mandante: x.mandante || "", comuna: x.comuna || "", region: x.region || "", tiposTrabajo: x.tiposTrabajo || [] }));
  }
  async function configTerreno() {
    return configEfectiva(await obtener("admin_config", "terreno").catch(() => null));
  }
  async function checklistDeProyecto(proyectoId) {
    const pr = proyectoId ? await obtenerProyecto(proyectoId) : null;
    const tipos = pr ? tiposDeProyecto(pr) : { categorias: [], detalles: [] };
    const cfg2 = await configTerreno();
    return { plantillas: plantillasDeTrabajos(tipos, cfg2.plantillas), instrumentos: instrumentosDeTrabajos(tipos), tipos };
  }
  async function misEquiposEnTerreno() {
    const p = yo();
    const mios = new Set((await misProyectos()).map((x) => x.id));
    return (await listarEquiposConEstado()).filter((e) => e.ubicacion.lugar === "terreno" && (e.ubicacion.personaId === p.id || mios.has(e.ubicacion.proyectoId))).map((e) => ({ id: e.id, nombre: e.nombre, numeroSerie: e.numeroSerie || "", proyectoId: e.ubicacion.proyectoId, calibracion: e.calibracion, alertasActivas: e.alertasActivas }));
  }
  async function reportar({ equipoId, tipo = "problema", descripcion }) {
    const p = yo();
    if (!equipoId) throw new Error("Elige el equipo.");
    if (!String(descripcion || "").trim()) throw new Error("Escribe qué pasa.");
    const eq = (await listarEquiposConEstado()).find((e) => e.id === equipoId);
    return reportarProblema({ equipoId, tipo, descripcion: String(descripcion).trim(), personaId: p.id, proyectoId: eq ? eq.ubicacion.proyectoId : null });
  }
  function tramosDeProyecto2(proyectoId) {
    return tramosDeProyecto(proyectoId);
  }
  function marcarTramoVolado2(proyectoId, tramoId, { volado: volado2 = true, fecha, nota = null } = {}) {
    const p = yo();
    return marcarTramoVolado(proyectoId, tramoId, { volado: volado2, ...fecha ? { fecha } : {}, por: p.nombre, nota });
  }
  var PORCENTAJES_AVANCE = PORCENTAJES;
  async function vuelosDeProyecto(proyectoId, hoy = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)) {
    yo();
    const hojas = (await planesDeProyecto(proyectoId)).filter((h) => h.resumen && (h.resumen.listaSectores || []).length);
    const out = [];
    for (const h of hojas) {
      const est2 = estadoSectores(h.resumen.listaSectores, await avanceDeHoja(h.id));
      const meta = metaDelDia(h.programa || [], est2, hoy);
      out.push({
        id: h.id,
        nombre: h.nombre || "Hoja de vuelo",
        fecha: h.fecha || null,
        sectores: est2.map((x) => ({ nombre: x.nombre, ha: x.ha, pct: x.pct, base: x.ultimo ? x.ultimo.base || "" : "", alturaBase: x.ultimo ? x.ultimo.alturaBase : null, fecha: x.ultimo ? x.ultimo.fecha : null })),
        totales: totalesAvance(est2),
        hoy: meta.hoy,
        atrasados: meta.atrasados,
        bases: [...new Set((h.programa || []).flatMap((d) => d.bases || []).map((b) => typeof b === "string" ? b : b && b.nombre).filter(Boolean))]
      });
    }
    return out;
  }
  async function registrarAvance2({ hojaId, sector, fecha, pct, base: base2 = "", alturaBase = null, obs = "" }) {
    const p = yo();
    return registrarAvanceSector({ hojaId, sector, fecha: fecha || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), pct, base: base2, alturaBase, obs }, { personaId: p.id, nombrePersona: p.nombre, origen: "terreno" });
  }
  async function opcionesProyecto(proyectoId) {
    const p = yo();
    if (!proyectoId) throw new Error("Elige el proyecto del Sistema.");
    const proy = await obtenerProyecto(proyectoId);
    if (!proy) throw new Error("Ese proyecto no está en este teléfono. Sincroniza con la nube del Sistema.");
    return { proyectoId, personaId: p.id, nombreProyecto: proy.nombre };
  }
  async function publicarMonografia2(m, { proyectoId } = {}) {
    return publicarMonografia(m, await opcionesProyecto(proyectoId));
  }
  async function publicarJornada2(jornada, levantamientos, { proyectoId } = {}) {
    return publicarJornada(jornada, levantamientos, await opcionesProyecto(proyectoId));
  }
  async function subirFoto(dataUrl, { proyectoId, tipo = "otra", monografiaId = null, puntoId = null, punto = "", lat = null, lng = null, hora = null, leyenda = "" } = {}) {
    const op = await opcionesProyecto(proyectoId);
    const archivoId = await guardarFoto(dataUrl, { ...op, duenoTipo: monografiaId ? "terreno_monografia" : "terreno_foto", duenoId: monografiaId, detalle: { tipo, monografiaId, puntoId, punto, lat, lng, hora: hora || (/* @__PURE__ */ new Date()).toISOString(), leyenda, autor: persona6().nombre } });
    return { archivoId };
  }
  async function estadoMonografias2(proyectoId) {
    yo();
    return estadoMonografias(proyectoId);
  }
  var CATEGORIAS_GASTO = CATEGORIAS2;
  var nombreProyecto = async (id) => id === OFICINA_ID ? "Oficina" : (await obtenerProyecto(id) || {}).nombre || "Proyecto";
  var aArchivo = async (a) => {
    if (!a) return null;
    if (typeof a !== "string") return a;
    const blob = await (await fetch(a)).blob();
    return new File([blob], `boleta.${(blob.type.split("/")[1] || "jpg").replace("jpeg", "jpg")}`, { type: blob.type });
  };
  var resumenGasto = (g) => ({
    id: g.id,
    fecha: g.fecha,
    monto: g.monto,
    categoria: g.categoria,
    comercio: g.comercio || "",
    nota: g.nota || "",
    proyectoId: g.proyectoId,
    rendicionId: g.rendicionId || null,
    archivoId: g.archivoId || null,
    personal: !!g.personal,
    sinBoleta: !!g.sinBoleta,
    motivoSinBoleta: g.motivoSinBoleta || "",
    creadoEn: g.creadoEn
  });
  async function proyectosGastos() {
    const p = yo();
    const lista = (await listarProyectos()).filter((x) => x.id !== OFICINA_ID && x.estado !== "cerrado").map((x) => ({ id: x.id, nombre: x.nombre, mio: x.encargadoId === p.id })).sort((a, b) => b.mio - a.mio || a.nombre.localeCompare(b.nombre, "es"));
    return [...lista, { id: OFICINA_ID, nombre: "Oficina", mio: false }];
  }
  async function misGastos(proyectoId) {
    const p = yo();
    const d = await cargarTodo();
    const lb = libroCuenta({ ...d, personaId: p.id, proyectoId });
    const b = lb.borrador;
    const nombres = /* @__PURE__ */ new Map();
    const nom = async (id) => {
      if (!nombres.has(id)) nombres.set(id, await nombreProyecto(id));
      return nombres.get(id);
    };
    const mias = d.rendiciones.filter((r) => r.personaId === p.id).sort((a, c) => (c.numero || 0) - (a.numero || 0));
    const rendiciones = [];
    for (const r of mias) {
      const ev = eventosDe(d.eventos, r.id), est2 = estadoRendicion(ev), gs = d.gastos.filter((g) => g.rendicionId === r.id);
      const env = ev.find((e) => e.tipo === "enviada"), dev = ultimo(ev, "devuelta"), pag = ultimo(ev, "pagada");
      rendiciones.push({
        id: r.id,
        numero: r.numero,
        proyectoId: r.proyectoId,
        proyecto: await nom(r.proyectoId),
        estado: est2,
        total: suma(gs),
        n: gs.length,
        fecha: env ? env.fecha : null,
        motivo: est2 === "devuelta" && dev ? dev.motivo : "",
        observados: est2 === "devuelta" && dev ? dev.observados || [] : [],
        pagado: est2 === "pagada" && pag ? { fecha: pag.fecha, monto: pag.monto || 0, reintegro: pag.reintegro || 0 } : null
      });
    }
    const devueltas = rendiciones.filter((r) => r.estado === "devuelta" && r.proyectoId === proyectoId).map((r) => ({ ...r, gastos: d.gastos.filter((g) => g.rendicionId === r.id).sort(ordenGastos).map(resumenGasto) }));
    const personales = d.gastos.filter((g) => g.personal && g.personaId === p.id && g.proyectoId === proyectoId).sort(ordenGastos).reverse().map(resumenGasto);
    const hoy = /* @__PURE__ */ new Date();
    const mes = mesDe(`${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-01`);
    const rm = resumenMes({ mes, gastos: d.gastos, eventos: d.eventos, personaId: p.id });
    const resumen2 = {
      mes,
      texto: nombreMes2(mes),
      totales: rm.totales,
      proyectos: await Promise.all(rm.proyectos.map(async (x) => ({ proyectoId: x.proyectoId, nombre: await nom(x.proyectoId), gastado: x.gastado, abonado: x.abonado, porCobrar: x.porCobrar }))),
      abonos: await Promise.all(rm.abonos.map(async (a) => ({ id: a.id, fecha: a.fecha, monto: a.monto, nota: a.nota || "", proyectoId: a.proyectoId, proyecto: await nom(a.proyectoId), quitable: !a.rendicionId })))
    };
    return {
      proyectoId,
      numeroSiguiente: numeroSiguiente(d.rendiciones, p.id),
      borrador: { gastos: [...b.gastos].sort(ordenGastos).reverse().map(resumenGasto), fondo: b.fondo, gastado: b.gastado, saldo: b.saldo, anterior: b.anterior, depositos: b.depositos },
      devueltas,
      rendiciones,
      personales,
      resumen: resumen2
    };
  }
  async function gastosDevueltos() {
    const p = persona6();
    if (!p) return [];
    const d = await cargarTodo();
    return d.rendiciones.filter((r) => r.personaId === p.id && estadoRendicion(eventosDe(d.eventos, r.id)) === "devuelta").map((r) => ({ id: r.id, numero: r.numero, proyectoId: r.proyectoId, motivo: (ultimo(eventosDe(d.eventos, r.id), "devuelta") || {}).motivo || "" }));
  }
  async function guardarGasto2(datos, { archivo = null, confirmarDuplicado = false } = {}) {
    const p = yo();
    const d = await cargarTodo();
    const previo = datos.id ? d.gastos.find((g2) => g2.id === datos.id) : null;
    if (datos.id && !previo) throw new Error("Ese gasto ya no existe.");
    if (previo) {
      if (previo.personaId !== p.id) throw new Error("Ese gasto es de otra persona.");
      const est2 = previo.rendicionId ? estadoRendicion(eventosDe(d.eventos, previo.rendicionId)) : "borrador";
      if (!gastoEditable(previo, est2)) throw new Error("Ese gasto ya está en una rendición enviada: no se puede cambiar.");
    }
    const g = {
      ...previo || { personaId: p.id, rendicionId: null },
      monto: Math.round(Number(datos.monto) || 0),
      categoria: datos.categoria || "",
      fecha: datos.fecha || "",
      proyectoId: previo && previo.rendicionId ? previo.proyectoId : datos.proyectoId || "",
      comercio: String(datos.comercio || "").trim(),
      nota: String(datos.nota || "").trim(),
      personal: !!datos.personal,
      sinBoleta: false,
      motivoSinBoleta: "",
      tieneBoletaNueva: !!archivo
    };
    const probs = problemasGasto(g).map((t) => t.startsWith("Agrega la foto") ? "Agrega la foto de la boleta o del comprobante." : t);
    if (probs.length) throw new Error(probs.join(" "));
    if (!confirmarDuplicado) {
      const dups = posiblesDuplicados(g, d.gastos);
      if (dups.length) return { duplicados: dups.map(resumenGasto) };
    }
    fijarPersona3(p.id);
    const carpeta = `Gastos/${await nombreProyecto(g.proyectoId)}/${p.nombre}`;
    const guardado = await guardarGasto(g, { archivo: await aArchivo(archivo), carpeta });
    return { gasto: resumenGasto(guardado || g) };
  }
  async function eliminarGasto(id) {
    const p = yo();
    const d = await cargarTodo();
    const g = d.gastos.find((x) => x.id === id);
    if (!g) return;
    if (g.personaId !== p.id) throw new Error("Ese gasto es de otra persona.");
    const est2 = g.rendicionId ? estadoRendicion(eventosDe(d.eventos, g.rendicionId)) : "borrador";
    if (!gastoEditable(g, est2)) throw new Error("Ese gasto ya está en una rendición enviada: no se puede borrar.");
    fijarPersona3(p.id);
    await gastoAPapelera(id);
  }
  async function restaurarGasto2(id) {
    yo();
    return restaurarGasto(id);
  }
  async function registrarAbono({ proyectoId, monto, fecha, nota = "" }) {
    const p = yo();
    fijarPersona3(p.id);
    const hoy = /* @__PURE__ */ new Date();
    const iso = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-${String(hoy.getDate()).padStart(2, "0")}`;
    await registrarDeposito({ personaId: p.id, proyectoId, monto: Math.round(Number(monto) || 0), fecha: fecha || iso, nota: String(nota || "").trim(), origen: "persona" });
  }
  async function quitarAbono(id) {
    const p = yo();
    fijarPersona3(p.id);
    return quitarDeposito(id);
  }
  async function restaurarAbono(id) {
    const p = yo();
    fijarPersona3(p.id);
    return restaurarDeposito(id);
  }
  async function boleta(archivoId) {
    if (!archivoId) return null;
    const info = await infoArchivo(archivoId);
    const url = await urlArchivo(archivoId).catch(() => null);
    return url ? { url, mime: info ? info.mime : "", nombre: info ? info.nombre : "boleta" } : null;
  }
  async function conectarNube() {
    await conectar();
    const carpeta = leer(CLAVE_CARPETA);
    if (carpeta && !estado().carpetaId) await usarCarpeta(carpeta);
    else await sincronizar();
    await intentarCodigoPendiente();
    return estado();
  }
  var estadoNube = () => estado();
  var alCambiarNube = (fn) => alEstado(fn);
  var alLlegarDatos = (fn) => {
    oyentesDatos2.add(fn);
    return () => oyentesDatos2.delete(fn);
  };
  var sincronizar2 = () => sincronizar();
  var codigoQR = () => codigoPendiente;
  return __toCommonJS(conexion_terreno_exports);
})();
