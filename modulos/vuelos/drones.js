// modulos/vuelos/drones.js — catálogo de drones y cámaras para planificar.
// Valores de referencia de las fichas técnicas del fabricante: se pueden corregir en la app
// (Vuelos → Drones) y la corrección se guarda en el almacén vuelos_drones.
// Un dron puede tener varios sensores (Matrice 300: L2 o L1): cada combinación es una entrada con la misma «familia».
// Los Mavic 2 Enterprise no van: en la flota se usan solo para termografía de cables.

export const DRONES_BASE = [
  {
    id: 'm4e', familia: 'm4e', familiaNombre: 'DJI Matrice 4E', sensor: 'Cámara gran angular',
    nombre: 'DJI Matrice 4E (cámara gran angular)',
    // Focal efectiva 12,20 mm (ficha: 12,29 mm): con ella la altura para un GSD calza con DJI Pilot 2 (3,5 cm/px → 130,3 m).
    sensorAnchoMm: 17.3, sensorAltoMm: 13.0, focalMm: 12.2, focalFichaMm: 12.29, pixelesAncho: 5280, pixelesAlto: 3956,
    obturador: 'mecanico', velocidadMaxMs: 21, autonomiaMin: 49, intervaloMinS: 0.5,
    vientoMaxMs: 12, rafagaMaxMs: 12, lidar: null,
  },
  {
    id: 'm300-l2', familia: 'm300', familiaNombre: 'DJI Matrice 300 RTK', sensor: 'Zenmuse L2',
    nombre: 'DJI Matrice 300 RTK · Zenmuse L2',
    sensorAnchoMm: 17.3, sensorAltoMm: 13.0, focalMm: 12.29, pixelesAncho: 5280, pixelesAlto: 3956,
    obturador: 'mecanico', velocidadMaxMs: 15, autonomiaMin: 30, intervaloMinS: 0.7,
    vientoMaxMs: 12, rafagaMaxMs: 15,
    lidar: { puntosPorSegundo: 240000, fovGrados: 70 },
  },
  {
    id: 'm300-l1', familia: 'm300', familiaNombre: 'DJI Matrice 300 RTK', sensor: 'Zenmuse L1',
    nombre: 'DJI Matrice 300 RTK · Zenmuse L1',
    sensorAnchoMm: 13.2, sensorAltoMm: 8.8, focalMm: 8.8, pixelesAncho: 5472, pixelesAlto: 3648,
    obturador: 'mecanico', velocidadMaxMs: 15, autonomiaMin: 30, intervaloMinS: 1.0,
    vientoMaxMs: 12, rafagaMaxMs: 15,
    lidar: { puntosPorSegundo: 240000, fovGrados: 70.4 },
  },
  {
    // v0.11.1 · Matrice 400 + Zenmuse L3 (ficha DJI): RGB 4/3" de 100 MP (12288 × 8192), dos cámaras RGB que juntas cubren 107°.
    // v0.25 · Calzado con DJI Pilot 2 (GSD 3,0 cm → 298,9 m; antes 307 m con 14,4 mm): focal efectiva 14,03 mm. DJI no publica la focal real.
    // LiDAR: la ficha da 80° (escaneo lineal), pero Pilot 2 espacia las líneas con un barrido útil de 70° (con 40 % lateral y 15 m/s
    // la ruta de un caso real salió 4 h 11 min igual que en el control). Se guarda el 80° anterior para ignorar correcciones viejas iguales a él.
    // Fotos: las dos cámaras forman una franja de 107° (fovFotosGrados): el traslape lateral de fotos se mide sobre esa franja, no sobre una sola cámara.
    // Autonomía: la ficha da 59 min solo con H30T; con la L3 (1,6 kg + conector) se estiman 45 min: corregir con vuelos reales.
    id: 'm400-l3', familia: 'm400', familiaNombre: 'DJI Matrice 400', sensor: 'Zenmuse L3',
    nombre: 'DJI Matrice 400 · Zenmuse L3',
    sensorAnchoMm: 17.3, sensorAltoMm: 11.53, focalMm: 14.03, focalFichaMm: 14.4, pixelesAncho: 12288, pixelesAlto: 8192, fovFotosGrados: 107,
    obturador: 'mecanico', velocidadMaxMs: 20, autonomiaMin: 45, intervaloMinS: 1.0,
    vientoMaxMs: 12, rafagaMaxMs: 12,
    lidar: { puntosPorSegundo: 350000, fovGrados: 70, fovAnteriorGrados: 80 },
  },
  {
    id: 'p4rtk', familia: 'p4rtk', familiaNombre: 'DJI Phantom 4 RTK', sensor: 'Cámara integrada',
    nombre: 'DJI Phantom 4 RTK',
    sensorAnchoMm: 13.2, sensorAltoMm: 8.8, focalMm: 8.8, pixelesAncho: 5472, pixelesAlto: 3648,
    obturador: 'mecanico', velocidadMaxMs: 14, autonomiaMin: 30, intervaloMinS: 2.0,
    vientoMaxMs: 10, rafagaMaxMs: 10, lidar: null,
  },
];

export const CAMPOS_DRON = [
  ['sensorAnchoMm', 'Ancho del sensor', 'mm'],
  ['sensorAltoMm', 'Alto del sensor', 'mm'],
  ['focalMm', 'Distancia focal real', 'mm'],
  ['pixelesAncho', 'Ancho de la imagen', 'px'],
  ['pixelesAlto', 'Alto de la imagen', 'px'],
  ['velocidadMaxMs', 'Velocidad máxima de misión', 'm/s'],
  ['autonomiaMin', 'Autonomía por batería (ficha)', 'min'],
  ['intervaloMinS', 'Intervalo mínimo entre fotos', 's'],
  ['vientoMaxMs', 'Viento sostenido máximo', 'm/s'],
  ['rafagaMaxMs', 'Ráfaga máxima', 'm/s'],
];
