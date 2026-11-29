import { FittingItem, SkillItem } from '../../types';

export interface ExplorationActivityCard {
  id: string;
  code: string;
  title: string;
  frigateRole: string;
  keyModules: string;
  objective: string;
  riskNote: string;
}

export const EXPLORATION_CORE_ACTIVITIES: ExplorationActivityCard[] = [
  {
    id: 'act-scanning',
    code: 'ACT-01',
    title: 'Exploración & Mapeo de WH',
    frigateRole: 'Fragata de Exploración / WH (Heron)',
    keyModules: 'Sisters Core Probe Launcher + 4x Scan Rangefinding Array I + Scan Acquisition Array I',
    objective:
      'Revelar señales cósmicas al 100%, registrar su ID de 3 letras en carpetas compartidas y documentar entradas/salidas de agujeros de gusano con temporizador.',
    riskNote:
      'Una variante económica con Core Probe Launcher I se usa para saltar dentro del WH y marcar el regreso sin arriesgar el lanzador Sisters.',
  },
  {
    id: 'act-relic',
    code: 'ACT-02',
    title: 'Anomalías de Reliquias (Relic Sites)',
    frigateRole: 'Fragata de Reliquias (Magnate)',
    keyModules: 'Relic Analyzer I + 2x Small Emission Scope Sharpener I + 5MN Microwarpdrive I',
    objective:
      'Abrir contenedores de ruinas piratas (Debris, Rubble, Remains, Ruins) maximizando coherencia y ataque del virus enfocado en arqueología.',
    riskNote:
      'Al llevar solo Relic Analyzer y rigs dedicados (+20 coherencia), evitas perder módulos caros de escaneo si te cazan dentro del sitio.',
  },
  {
    id: 'act-data',
    code: 'ACT-03',
    title: 'Anomalías de Datos (Data Sites)',
    frigateRole: 'Fragata de Datos (Magnate)',
    keyModules: 'Data Analyzer I + 2x Small Memetic Algorithm Bank I + Acolyte II x5',
    objective:
      'Hackear nodos de datos (Info Shard, Com Tower, Mainframe, Databank) para extraer planos, datacores y componentes de desencriptación.',
    riskNote:
      'Separa los rigs de datos de los de reliquias. Un casco T1 con 2x Inertial Stabilizers I y 2x Nanofiber I alinea rápido para escapar.',
  },
  {
    id: 'act-deepflow',
    code: 'ACT-04',
    title: 'Deepflow Rift / Grieta de Flujo Profundo',
    frigateRole: 'Fragata de Exploración con Tractores (Heron)',
    keyModules: '2x Small Tractor Beam I + Sisters Core Probe Launcher',
    objective:
      'Disparar dos rayos tractores en ciclo contra la grieta espacial durante 18 minutos para extraer hasta 27 contenedores en Null-Sec (21 en High-Sec).',
    riskNote:
      'Usar 2x Small Tractor Beam I mantiene la inestabilidad bajo el umbral del 33% y evita que salgan las 3 oleadas de drones NPC que cierran la grieta.',
  },
];

export const DOCTRINE_DISCIPLINE_PILLARS: {
  code: string;
  title: string;
  detail: string;
}[] = [
  {
    code: 'DISC-01',
    title: 'Colocar temporizadores en marcadores',
    detail:
      'Cada señal temporal y cada agujero de gusano se guarda con tiempo de expiración según la ventana de información para no dejar basura obsoleta en la carpeta compartida.',
  },
  {
    code: 'DISC-02',
    title: 'Marcar ambos lados de cada Wormhole',
    detail:
      'Antes de moverte al cruzar un WH, guarda siempre el marcador de regreso en el punto exacto de aparición. Distingue entrada y salida porque su descripción cambia según el lado.',
  },
  {
    code: 'DISC-03',
    title: 'Reducir el costo de cada pérdida',
    detail:
      'Distribuir la operación en 3 fragatas T1 especializadas reduce la probabilidad de fallar el minijuego (rigs dedicados) y evita perder el lanzador Sisters mientras hackeas contenedores.',
  },
];

export interface InterfaceWindowGuide {
  id: string;
  name: string;
  shortcut: string;
  alwaysVisibleUndocked: boolean;
  purpose: string;
  rules: string[];
}

export const EXPLORATION_INTERFACES: InterfaceWindowGuide[] = [
  {
    id: 'ui-bookmarks',
    name: 'Ubicaciones / Marcadores (Bookmarks)',
    shortcut: 'L / Ctrl + B',
    alwaysVisibleUndocked: true,
    purpose:
      'Muestra las carpetas personales y compartidas (online y offline) con las coordenadas espaciales guardadas en el sistema.',
    rules: [
      'Requiere permiso de tu corporación o alianza para visualizar y escribir en la carpeta compartida.',
      'Límite estricto del cliente: máximo 3 carpetas compartidas conectadas simultáneamente + todas las carpetas personales que necesites.',
      'Las carpetas compartidas suelen aparecer desconectadas por defecto: abre el menú de carpetas compartidas → submenú de carpetas con acceso, busca la carpeta de exploración de tu corp y conéctala.',
      'Usa carpetas personales offline para archivar puntos propios y no saturar de subcarpetas la carpeta compartida de la alianza.',
    ],
  },
  {
    id: 'ui-overview',
    name: 'Overview (Vista General) en 2 Ventanas',
    shortcut: 'Configuración de Pestañas',
    alwaysVisibleUndocked: true,
    purpose:
      'Muestra objetos cercanos, naves en grid y puntos warpeables del sistema solar.',
    rules: [
      'Separa el Overview en dos ventanas distintas para eliminar ruido visual: una ventana para objetivos warpeables lejanos (estaciones, puertas de salto, planetas, lunas) y otra ventana para interacción en grid (naves, contenedores, drones, sondas).',
      'Reduce las columnas visibles a lo esencial (Icono, Distancia, Nombre, Tipo, Velocidad, Alianza/Corp) para que tu PC y tu vista procesen la amenaza de inmediato.',
      'Las naves enemigas deben ser visibles en TODAS las pestañas de interacción con tu nave (Logística, PvE y PvP).',
      'Crea un filtro o pestaña dedicada a "Sondas" para detectar Sondas de Combate (Combat Scanner Probes) tanto en el Overview como en el D-Scan.',
    ],
  },
  {
    id: 'ui-dscan',
    name: 'Escáner Direccional (D-Scan)',
    shortcut: 'V (Escanear) / Alt + D',
    alwaysVisibleUndocked: true,
    purpose:
      'Detecta la presencia de la mayoría de naves (excepto encubiertas con Cloak activo) y sondas dentro de un radio máximo de 14.3 UA.',
    rules: [
      'Obligatorio mantenerlo siempre abierto y visible mientras estés desacoplado.',
      'Opera por defecto a 360° de ángulo para detectar cazadores tanto por delante como por detrás de la dirección de tu nave.',
      'Vincula su filtro activo con un perfil que incluya siempre Naves y Sondas de Combate.',
    ],
  },
  {
    id: 'ui-probes',
    name: 'Escáner de Sondas & Mapa del Sistema Solar',
    shortcut: 'Alt + P',
    alwaysVisibleUndocked: false,
    purpose:
      'Lista las Señales Cósmicas (ID de 3 letras), su porcentaje de resolución y permite posicionar el cubo de 8 sondas en el espacio 3D.',
    rules: [
      'Cruza siempre el ID de 3 letras (ej. ABC-123) de las señales con cruz roja contra la ventana de Bookmarks antes de lanzar sondas.',
      'Usa doble clic en el fondo vacío del mapa del sistema solar para alternar entre vista superior (plano horizontal) y vista lateral (plano vertical) sin marearte rotando con el ratón.',
    ],
  },
  {
    id: 'ui-galaxy-map',
    name: 'Mapa Galáctico (Estadísticas de Actividad)',
    shortcut: 'F10',
    alwaysVisibleUndocked: false,
    purpose:
      'Evalúa la actividad hostil en tu ruta consultando naves/cápsulas destruidas y pilotos en el espacio.',
    rules: [
      'Configura la disposición en "Abstract Layout" para leer las conexiones entre sistemas sin ruido tridimensional.',
      'Filtra por color en el menú Estadísticas: Naves destruidas (última hora / 24h), Cápsulas destruidas, Pilotos en el espacio vs. Acoplados y Media de pilotos.',
    ],
  },
];

export const WARP_AND_STAGING_RULES: {
  code: string;
  title: string;
  metric: string;
  detail: string;
}[] = [
  {
    code: 'WARP-150',
    title: 'Regla de los 150 km para Warpear',
    metric: '> 150 km',
    detail:
      'Cualquier objeto del espacio (excepto naves de jugadores sin flota) situado a más de 150 km de tu posición actual habilita la acción de activar el motor Warp hacia él.',
  },
  {
    code: 'WARP-100',
    title: 'Warp Predeterminado a 100 km',
    metric: 'Default 100 km',
    detail:
      'Configura el botón de warp predeterminado a 100 km. Caer a 100 km de lunas, planetas, anomalías o marcadores desconocidos te da margen para observar el grid y escapar.',
  },
  {
    code: 'STAGE-STATIONS',
    title: 'Red de Fragatas en Estaciones & Asset Safety',
    metric: 'Evitar Gates',
    detail:
      'Cruzar gates repetidamente con equipo caro multiplica tus muertes. Guarda copias de tus 3 fragatas T1 baratas en distintas estaciones de la región. Ten presente que si una estructura Upwell corporativa o de alianza es destruida, tus naves pasarán automáticamente a Asset Safety ("Seguridad de los bienes") en un sistema Low-Sec aleatorio, exigiendo una tasa en ISK y logística para recuperarlas.',
  },
];

export interface ProbeSignalStageItem {
  id: string;
  step: number;
  visualIndicator: string;
  certaintyGrade: string;
  meaning: string;
  nextAction: string;
}

export const PROBE_SIGNAL_STAGES: ProbeSignalStageItem[] = [
  {
    id: 'sig-sphere-red',
    step: 1,
    visualIndicator: 'X roja dentro de una esfera difusa roja gigante',
    certaintyGrade: 'Detección débil de volumen (1 sonda)',
    meaning:
      'Solo una sonda ha rozado la señal. La anomalía se encuentra en algún lugar dentro del volumen completo de esa esfera roja.',
    nextAction:
      'Aumenta el alcance (volumen) de las sondas para que cubran toda la esfera difusa roja, centra el cubo en la X y presiona Analizar.',
  },
  {
    id: 'sig-ring-dotted',
    step: 2,
    visualIndicator: 'X roja con un aro / circunferencia de líneas punteadas',
    certaintyGrade: 'Intersección planar (2 sondas)',
    meaning:
      'La señal cósmica se encuentra sobre algún punto del perímetro demarcado por la circunferencia de líneas punteadas.',
    nextAction:
      'Coloca el centro del cubo sobre el aro y abre el radio de las sondas para cubrir todo el perímetro punteado y un poco más antes del siguiente análisis.',
  },
  {
    id: 'sig-two-dots',
    step: 3,
    visualIndicator: 'Dos puntos rojos conectados por una línea punteada',
    certaintyGrade: 'Ambigüedad dual (3 sondas)',
    meaning:
      'El volumen de tus sondas intersectó la señal en dos posibles ubicaciones. La longitud de la línea indica el margen de error del análisis previo.',
    nextAction:
      'Identifica cuál de los dos extremos está MÁS ALEJADO del centro actual de tu cubo de sondas, desplaza el cubo hacia ese punto lejano y vuelve a analizar.',
  },
  {
    id: 'sig-single-sphere',
    step: 4,
    visualIndicator: 'Un punto rojo en el centro de una pequeña esfera difusa',
    certaintyGrade: 'Punto único sin clasificar (< 25%)',
    meaning:
      'Ya tienes localizada la coordenada aproximada y la señal está a punto de revelar su categoría (Data, Relic, Wormhole, Gas o Combat).',
    nextAction:
      'Centra las sondas exactamente sobre el punto (usando doble clic para alinear ambos planos 2D) y ajusta el radio para envolver la esfera difusa.',
  },
  {
    id: 'sig-percentage-dot',
    step: 5,
    visualIndicator: 'Punto con marcación porcentual (25% – 99%) en su contorno',
    certaintyGrade: 'Tipo revelado · Fijando coordenada de Warp',
    meaning:
      'El escáner ya muestra qué tipo de sitio es. A partir del 75% se revela el nombre exacto de la anomalía; al 100% el icono pasa a verde y habilita el warp.',
    nextAction:
      'Reduce el radio de las sondas a 2 UA o menos paso a paso (1 UA, 0.5 UA, 0.25 UA) re-centrando en cada barrido hasta llegar al 100% verde.',
  },
];

export const SCANNING_WORKFLOW_STEPS: {
  step: string;
  title: string;
  detail: string;
}[] = [
  {
    step: '01',
    title: 'Triaje de Sistema: Escáner vs. Bookmarks',
    detail:
      'Al entrar al sistema, abre el Escáner de Sondas y la carpeta de Bookmarks. Si hay señales con X roja cuyo ID de 3 letras ya está guardado en Bookmarks (y sabes que no es un sitio con torretas de largo alcance), puedes warpear a 100 km directamente desde el marcador sin lanzar sondas. Si todas las señales ya están reveladas en el bookmark, salta al siguiente sistema.',
  },
  {
    step: '02',
    title: 'Despliegue desde Punto Seguro (+100 km)',
    detail:
      'Si existen señales cuyo ID no figura en la carpeta compartida, haz warp a +100 km de una luna, planeta o a un safepoint en espacio vacío. Con el lanzasondas cargado con 8 sondas de núcleo, pulsa "Lanzar".',
  },
  {
    step: '03',
    title: 'Barrido Inicial y Centrado de Cámara',
    detail:
      'En sistemas con muchas firmas, inicia con un barrido de amplio volumen para ver cuáles suben de porcentaje con menor esfuerzo. Haz clic sobre la señal objetivo en la lista o en el mapa solar para que la cámara tome ese icono como eje de rotación.',
  },
  {
    step: '04',
    title: 'Control del Cubo: Flechas 1D vs. Caras 2D',
    detail:
      'Usa las 6 flechas del cubo para desplazamientos unidimensionales limpios sobre un solo eje. Evita arrastrar las caras del cubo salvo que la cámara esté completamente perpendicular al plano de movimiento, ya que en perspectiva oblicua desplazarás las sondas en profundidad sin notarlo.',
  },
  {
    step: '05',
    title: 'Técnica del Doble Clic (Sin Mareos 3D)',
    detail:
      'Como corriges coordenadas 3D en un monitor 2D, no gires la cámara en diagonal continuamente. Haz doble clic en un espacio vacío del Mapa del Sistema Solar para alternar instantáneamente entre la vista cenital (arriba) y la vista de perfil (lateral). Alinea en vista superior, haz doble clic, alinea en vista lateral y pulsa Analizar.',
  },
  {
    step: '06',
    title: 'Señales Nivel IV y V: Control Manual con Ctrl y Shift',
    detail:
      'Algunas firmas de dificultad Nivel 4 o 5 resisten incluso con el radio al mínimo (0.25 UA) si tus skills de Astrometrics están limitadas por clon Alpha. Mantén pulsado Ctrl mientras arrastras para cerrar la distancia entre las sondas hacia el centro, o mantén Shift para mover o reposicionar sondas individuales manualmente y concentrar toda la fuerza de escaneo sobre el punto.',
  },
  {
    step: '07',
    title: 'Guardado Limpio en Carpetas Compartidas',
    detail:
      'En cuanto el icono se ponga verde (100%), haz clic derecho sobre el resultado y guarda la ubicación conservando el ID de 3 letras para que cualquier compañero identifique la firma en su escáner. Agrupa Data, Relic y Combat en una misma subcarpeta operativa: sus propios nombres ya describen la actividad y evitas saturar de subcarpetas a la corporación.',
  },
];

export interface WormholeBookmarkField {
  field: string;
  sourceInInfoWindow: string;
  bookmarkRule: string;
  example: string;
}

export const WORMHOLE_BOOKMARK_FIELDS: WormholeBookmarkField[] = [
  {
    field: '1. Tiempo Restante (Caducidad)',
    sourceInInfoWindow:
      '"This wormhole seems to have..." (beginning to decay / reaching the end of its natural lifetime)',
    bookmarkRule:
      'Configura el temporizador de expiración del marcador (ej. 1 día o 4 horas si está en fin de vida) para que se limpie solo cuando colapse.',
    example: 'Expiración: Temporizador activo según vida restante',
  },
  {
    field: '2. ID + Clase del Sistema Destino',
    sourceInInfoWindow:
      '"This wormhole seems to lead into..." (high / low / null security space / unknown / dangerous / deadly unknown parts of space)',
    bookmarkRule:
      'Mantén el ID de 3 letras de la señal cósmica, borra el texto genérico "Unstable Wormhole" y escribe la clase del otro lado: HS, LS, Null o C1–C5.',
    example: 'KDF-812 -> Null  |  BTR-409 -> C3  |  XQP-110 -> HS',
  },
  {
    field: '3. Nombre del Sistema / Nota Táctica',
    sourceInInfoWindow: 'Verificación visual tras cruzar al otro lado del agujero',
    bookmarkRule:
      'Añade el nombre exacto del sistema solar al que conecta y una nota rápida si hay campamento, estructuras o salida cercana a hub.',
    example: 'KDF-812 -> Null (CJF-1P · Salida limpia)',
  },
];

export const WORMHOLE_INFO_TRANSLATION: {
  inGameText: string;
  destinationCode: string;
  meaning: string;
}[] = [
  {
    inGameText: 'High security space',
    destinationCode: 'HS',
    meaning: 'Conecta a un sistema de Alta Seguridad (0.5 a 1.0).',
  },
  {
    inGameText: 'Low security space',
    destinationCode: 'LS',
    meaning: 'Conecta a un sistema de Baja Seguridad (0.1 a 0.4).',
  },
  {
    inGameText: 'Null security space',
    destinationCode: 'Null',
    meaning: 'Conecta a Espacio Nulo (0.0 a -1.0).',
  },
  {
    inGameText: 'Unknown parts of space',
    destinationCode: 'C1 / C2 / C3',
    meaning: 'Conecta a un sistema J-Space de clase baja o media (frecuente para sitios piratas de reliquias/datos en C1–C3).',
  },
  {
    inGameText: 'Dangerous unknown parts of space',
    destinationCode: 'C4 / C5',
    meaning: 'Conecta a J-Space de clase alta (todos los sitios tienen defensas Sleeper).',
  },
  {
    inGameText: 'Deadly unknown parts of space',
    destinationCode: 'C6',
    meaning: 'Conecta a J-Space Clase 6 (flotas pesadas y capitales Sleeper).',
  },
];

export const WORMHOLE_RESTRICTIONS: {
  code: string;
  title: string;
  detail: string;
}[] = [
  {
    code: 'WH-01',
    title: 'No confundir el objeto Wormhole con un Sistema WH, ni Entrada con Salida',
    detail:
      'El agujero de gusano es el puente espacial; el sistema J-Space es el lugar al que puede llevar. Además, la entrada tiene un código (ej. K162 en el lado de salida y un tipo específico como C140 o N110 en el lado de origen): lee siempre la ventana "Show Info" warpeando a 100 km del agujero.',
  },
  {
    code: 'WH-02',
    title: 'Guardar el WH de regreso ANTES de moverte',
    detail:
      'En el instante en que apareces del otro lado tras cruzar un WH, tu primera acción obligatoria (antes de romper el cloak de sesión o mover la nave) es abrir Ctrl+B y guardar el marcador de la salida de regreso.',
  },
  {
    code: 'WH-03',
    title: 'PROHIBIDO cruzar con Afterburner o Microwarpdrive encendido',
    detail:
      'Activar un módulo de propulsión (5MN MWD o 1MN AB) incrementa drásticamente la masa efectiva de tu nave. Si saltas el agujero con el propulsor activo, restarás más masa al límite del WH y acelerarás su colapso (hazlo únicamente si el objetivo deliberado de tu flota es cerrar/rollear ese agujero).',
  },
  {
    code: 'WH-04',
    title: 'Desconexión en el espacio (Safe Logoff) y el mito del Local',
    detail:
      'Desconectarte del juego mientras tu nave está en el espacio te borra de la lista de jugadores del chat Local (en K-Space; en J-Space el Local nunca muestra pilotos salvo que hablen). Sin embargo, tu nave permanece física en el espacio durante el temporizador de desconexión o hasta que desaparezca: sigue siendo detectable por D-Scan y Sondas de Combate y puede ser destruida.',
  },
];

export const ROUTE_PREFERENCES_COMPARISON: {
  mode: string;
  priority: string;
  whenToUse: string;
}[] = [
  {
    mode: 'Prefer Shorter (Más corta)',
    priority: 'Menor número de saltos sin importar el nivel de seguridad (cruza HS, LS y Null).',
    whenToUse: 'Desplazamientos internos dentro de Null-Sec tras revisar estadísticas F10 y sistemas excluidos.',
  },
  {
    mode: 'Prefer Safer (Más segura)',
    priority: 'Prioriza sistemas High-Sec (0.5–1.0) siempre que exista camino.',
    whenToUse: 'Traslado de botín hacia hubs comerciales (Jita, Amarr, Dodixie) evitando fronteras Low-Sec.',
  },
  {
    mode: 'Prefer Less Secure (Menos segura)',
    priority: 'Prioriza sistemas Low-Sec y Null-Sec.',
    whenToUse: 'Rutas específicas de reconocimiento en baja seguridad o cuando evitas aduanas y ganks de High-Sec.',
  },
];

export const SAFE_JUMP_PROTOCOL_STEPS: {
  step: string;
  title: string;
  detail: string;
}[] = [
  {
    step: '01',
    title: 'Traza la ruta y filtra con Avoid System',
    detail:
      'Busca el destino en el Mapa Galáctico (F10), pulsa Set Destination, usa Add Waypoint si necesitas forzar el paso por un sistema concreto y abre "Gestionar ruta". Haz clic derecho → "Evitar sistema" (Avoid System) sobre cuellos de botella peligrosos.',
  },
  {
    step: '02',
    title: 'Audita estadísticas en el Mapa F10 (Abstract Layout)',
    detail:
      'Activa Abstract Layout y revisa en el menú Color → Estadísticas: Naves destruidas (última hora y 24h), Cápsulas destruidas, Pilotos en el espacio vs. Acoplados y Media de pilotos en los últimos 30 minutos.',
  },
  {
    step: '03',
    title: 'Crea un Safepoint en pleno Warp (Ctrl + B → Enter)',
    detail:
      'Al entrar a un sistema nuevo con neutrales, no vayas directo de gate a gate. Haz warp a +100 km hacia una luna o planeta y pulsa Ctrl + B + Enter a mitad del túnel de warp para crear un punto seguro en medio de la nada.',
  },
  {
    step: '04',
    title: 'Aproxímate a un Perch dentro de 14 UA de la Gate de salida',
    detail:
      'Desde tu safepoint, abre el mapa del sistema solar y localiza una luna, planeta o estructura que esté a menos de 14.3 UA de la puerta estelar (Gate) por la que quieres salir. Haz warp a +100 km de ese cuerpo celeste.',
  },
  {
    step: '05',
    title: 'Mide distancia exacta + margen en el D-Scan (360° → Cono)',
    detail:
      'Mira en el Overview a qué distancia exacta (en UA o km) está la Gate objetivo. Introduce en el alcance del D-Scan esa distancia + "un poquito más" y escanea a 360°. Si hay demasiadas naves en otros puntos del sistema que meten ruido visual, alinea la cámara hacia la Gate y cierra el ángulo del D-Scan (5°–30°) para confirmar si están acampando la puerta, pero vuelve luego a 360° para vigilar Sondas de Combate.',
  },
  {
    step: '06',
    title: 'Evalúa lo que el D-Scan NO ve y decide el salto',
    detail:
      'Recuerda dos límites: el D-Scan no detecta naves con dispositivo de invisibilidad activo (Cloak) en tu lado de la puerta, ni tampoco ve si hay un gatecamp esperándote del otro lado de la Gate. Con la lectura limpia en 14 UA y las estadísticas del F10 verificadas, salta y repite en el siguiente sistema.',
  },
];

export interface ContainerDifficultyRow {
  dataName: string;
  relicName: string;
  difficulty: 'Muy fácil' | 'Fácil' | 'Media' | 'Difícil';
  coreCoherenceNote: string;
  tacticalNote: string;
}

export const CONTAINER_DIFFICULTY_TABLE: ContainerDifficultyRow[] = [
  {
    dataName: 'Info Shard',
    relicName: 'Debris',
    difficulty: 'Muy fácil',
    coreCoherenceNote: 'Núcleo blando · Pocos nodos defensivos',
    tacticalNote: 'Resolución rápida; ideal para abrir camino sin gastar utilidades.',
  },
  {
    dataName: 'Com Tower',
    relicName: 'Rubble',
    difficulty: 'Fácil',
    coreCoherenceNote: 'Defensa ligera · Tablero pequeño/medio',
    tacticalNote: 'Suele contener 1 Firewall o Antivirus aislado.',
  },
  {
    dataName: 'Mainframe',
    relicName: 'Remains',
    difficulty: 'Media',
    coreCoherenceNote: 'Tablero denso · Posible Virus Suppressor',
    tacticalNote: 'Reserva tus utilidades (Kernel Rot / Shield) hasta descubrir las defensas críticas.',
  },
  {
    dataName: 'Databank',
    relicName: 'Ruins',
    difficulty: 'Difícil',
    coreCoherenceNote: 'Alta coherencia · Múltiples defensas activas',
    tacticalNote:
      'El contenedor de mayor valor del sitio. Con skills Alpha, usa rigs específicos (+20 coherencia) y prioriza eliminar cualquier Virus Suppressor al instante.',
  },
];

export interface HackingNodeGuideItem {
  id: string;
  name: string;
  category: 'Objetivo' | 'Exploración' | 'Defensivo' | 'Incógnita';
  statsProfile: string;
  priority: string;
  behavior: string;
  counterPlay: string;
}

export const HACKING_NODES_CATALOG: HackingNodeGuideItem[] = [
  {
    id: 'node-core',
    name: 'System Core (Núcleo del Sistema)',
    category: 'Objetivo',
    statsProfile: 'Coherencia alta / Ataque bajo (10–20)',
    priority: 'Objetivo Final',
    behavior:
      'Es la meta del minijuego. Al reducir su coherencia a cero se desbloquea el contenedor y obtienes el botín.',
    counterPlay:
      'Guarda un Kernel Rot o Secondary Vector si te queda poca vida al llegar al núcleo para rematarlo sin morir en el intercambio.',
  },
  {
    id: 'node-empty',
    name: 'Nodo Vacío (Regla del 1 al 5)',
    category: 'Exploración',
    statsProfile: 'Sin daño · Desbloquea paso a nodos adyacentes',
    priority: 'Lectura de Mapa',
    behavior:
      'Al hacer clic muestra fugazmente un número del 1 al 5 que indica a cuántos pasos de distancia está el nodo especial más cercano (Utilidad, Data Cache o System Core).',
    counterPlay:
      'Si revela un 4 o un 5, NO sigas abriendo nodos alrededor de esa zona: aléjate hacia el extremo opuesto del tablero para no destapar defensas innecesarias. Si muestra 2 → 1, estás pegado a un nodo clave.',
  },
  {
    id: 'node-suppressor',
    name: 'Virus Suppressor / Restoration Node',
    category: 'Defensivo',
    statsProfile: 'Coherencia media (60–80) / Ataque bajo (10–15)',
    priority: 'PRIORIDAD MÁXIMA #1',
    behavior:
      'Mientras siga vivo en el tablero, sabotea tu hackeo cada turno: refuerza la resistencia del sistema (los Restoration Nodes curan +10 de vida a otras defensas cada turno y los Virus Suppressors reducen tu ataque a la mitad), volviendo el hackeo matemáticamente insostenible.',
    counterPlay:
      'Elimínalo en cuanto aparezca con el menor número de clics posible. Lánzale un Secondary Vector (bomba de 3 turnos) o Kernel Rot de inmediato.',
  },
  {
    id: 'node-antivirus',
    name: 'Anti-Virus',
    category: 'Defensivo',
    statsProfile: 'Poca Coherencia (30–40) / Mucho Daño (30–40)',
    priority: 'Alta (si bloquea paso)',
    behavior:
      'Cañón de cristal: aguanta pocos golpes pero devuelve un daño altísimo por cada ataque que sobreviva.',
    counterPlay:
      'No lo ataques a pecho descubierto si no puedes matarlo de un golpe. Activa antes un Polymorphic Shield (absorbe 2 golpes) o pégale un Secondary Vector.',
  },
  {
    id: 'node-firewall',
    name: 'Firewall (Cortafuegos)',
    category: 'Defensivo',
    statsProfile: 'Mucha Coherencia (60–90) / Poco Daño (10–20)',
    priority: 'Evitar o Partir a la Mitad',
    behavior:
      'Muro esponja diseñado para desgastar tu coherencia a base de obligarte a golpearlo 4 o 5 veces seguidas.',
    counterPlay:
      'Si puedes rodearlo por otro camino, ignóralo. Si bloquea el único paso al Core, usa la utilidad del rectángulo (Kernel Rot) para partir su vida un 50% antes de golpearlo.',
  },
  {
    id: 'node-cache',
    name: 'Data Cache (Punto Blanco)',
    category: 'Incógnita',
    statsProfile: '50% Utilidad beneficiosa / 50% Subsistema defensivo hostil',
    priority: 'Solo cuando se requiera',
    behavior:
      'Contenedor misterioso en forma de círculo blanco sólido. Nunca contiene el System Core: al abrirlo se transforma o bien en una utilidad gratuita o bien en un enemigo defensivo.',
    counterPlay:
      'Ábrelo únicamente cuando necesites desesperadamente una utilidad para sobrevivir o romper un bloqueo. Nunca los abras todos por curiosidad.',
  },
];

export interface HackingUtilityItem {
  id: string;
  name: string;
  iconShape: string;
  effect: string;
  bestTarget: string;
}

export const HACKING_UTILITIES_CATALOG: HackingUtilityItem[] = [
  {
    id: 'util-repair',
    name: 'Self Repair (Autorreparación)',
    iconShape: 'Cruz médica / Llave',
    effect: 'Recupera entre 5 y 10 puntos de vida (coherencia) por turno durante los siguientes 3 turnos.',
    bestTarget: 'Actívala en cuanto bajes de 40 de coherencia y aún te queden movimientos de exploración por hacer.',
  },
  {
    id: 'util-rot',
    name: 'Kernel Rot (Rectángulo)',
    iconShape: 'Rectángulo segmentado',
    effect: 'Reduce instantáneamente en un 50% la coherencia (vida actual) del nodo defensivo seleccionado.',
    bestTarget: 'Ideal contra Firewalls de mucha vida (80–90) o sobre el propio System Core antes de rematarlo.',
  },
  {
    id: 'util-shield',
    name: 'Polymorphic Shield (Escudo)',
    iconShape: 'Escudo hexagonal',
    effect: 'Evita que tu virus reciba daño durante los próximos 2 impactos enemigos.',
    bestTarget: 'Úsalo justo antes de golpear nodos Anti-Virus o defensas con 30–40 de ataque.',
  },
  {
    id: 'util-vector',
    name: 'Secondary Vector (Bomba de 3 turnos)',
    iconShape: 'Mira / Vector secundario',
    effect: 'Inyecta un ataque parásito que inflige daño directo al objetivo durante los siguientes 3 turnos sin que tú recibas contraataque.',
    bestTarget: 'Especialmente útil para destruir Virus Suppressors, Restoration Nodes o Anti-Virus mientras sigues explorando otras casillas.',
  },
];

export const DEEPFLOW_RIFT_PARAMETERS: {
  metric: string;
  value: string;
  detail: string;
}[] = [
  {
    metric: 'Módulos requeridos',
    value: '2x Small Tractor Beam I',
    detail:
      'Equípalos en las ranuras altas junto al lanzasondas (como en el fit Heron *CScan Sisters). No entres al agujero: bloquéalo como objetivo y activa los tractores sobre él.',
  },
  {
    metric: 'Duración máxima',
    value: '18 minutos',
    detail:
      'La ventana de la anomalía muestra 3 indicadores en tiempo real: Inestabilidad (%), Contenedores recuperados y Tiempo restante.',
  },
  {
    metric: 'Tope de Contenedores',
    value: '27 en Null-Sec / 21 en High-Sec',
    detail:
      'Cada ciclo exitoso escupe contenedores (Deepflow Adaptive Canisters) que contienen cajas con materiales industriales y componentes para fabricar módulos de naves especiales.',
  },
  {
    metric: 'Umbral de Inestabilidad',
    value: '< 33% (Zona Segura)',
    detail:
      'Con solo 2x Small Tractor Beam I respetando su ciclo, la inestabilidad se mantiene baja. Montar un 3er Tractor Beam es una trampa: sube la inestabilidad por encima del 33%, invoca oleadas de drones NPC agresivos y a la 3ª oleada la grieta colapsa y termina la anomalía.',
  },
];

export const EXPLORATION_FITTINGS_LIST: FittingItem[] = [
  {
    id: 'exp-fit-wh-budget',
    title: 'Fragata de Exploración WH (Bajo Costo)',
    ship: 'Heron',
    typeId: 605,
    clone: 'alpha-omega',
    cloneLabel: 'ALPHA & OMEGA',
    environment: 'Wormholes / Marcado de Entrada y Salida',
    estimatedCost: '~5.5M ISK',
    notes:
      'Configuración descartable diseñada para entrar a agujeros de gusano desconocidos, marcar la salida de regreso y escanear sin arriesgar un Sisters Core Probe Launcher. Conserva las 16x Sisters Core Scanner Probes para compensar la menor fuerza del lanzador T1.',
    eft: `[Heron, Fragata de Exploracion WH]

Scan Rangefinding Array I
Scan Rangefinding Array I
Scan Rangefinding Array I
Scan Acquisition Array I

Core Probe Launcher I

Small Gravity Capacitor Upgrade I
Small Gravity Capacitor Upgrade I


Sisters Core Scanner Probe x16`,
  },
  {
    id: 'exp-fit-heron-sisters',
    title: 'Heron *CScan Sisters (Escáner Maestro & Deepflow Rift)',
    ship: 'Heron',
    typeId: 605,
    clone: 'alpha-omega',
    cloneLabel: 'ALPHA & OMEGA',
    environment: 'Null-Sec / Escaneo Nivel IV-V & Deepflow Rifts',
    estimatedCost: '~42M ISK',
    notes:
      'La fragata principal de escaneo y Deepflow Rifts de la doctrina Iamigo. Combina 4x Scan Rangefinding Array I, Sisters Core Probe Launcher y 2x Small Gravity Capacitor Upgrade I para abrir firmas Nivel 4 y 5 en clon Alpha, además de 2x Small Tractor Beam I listos para extraer los 27 contenedores de una Deepflow Rift sin superar el 33% de inestabilidad.',
    eft: `[Heron, *CScan Sisters]
Inertial Stabilizers II
Inertial Stabilizers II

Scan Rangefinding Array I
Scan Rangefinding Array I
Scan Rangefinding Array I
Scan Rangefinding Array I
Scan Acquisition Array I

Sisters Core Probe Launcher
Small Tractor Beam I
Small Tractor Beam I

Small Gravity Capacitor Upgrade I
Small Gravity Capacitor Upgrade I

Acolyte II x5

Sisters Core Scanner Probe x16`,
  },
  {
    id: 'exp-fit-magnate-relic',
    title: 'Magnate **CRelics Core t1 (Especialista en Reliquias)',
    ship: 'Magnate',
    typeId: 29248,
    clone: 'alpha-omega',
    cloneLabel: 'ALPHA & OMEGA',
    environment: 'Null-Sec / Anomalías de Reliquias',
    estimatedCost: '~2.2M ISK',
    notes:
      'Fragata ultra económica dedicada exclusivamente a limpiar sitios de reliquias ya guardados en tus Bookmarks. Monta 2x Small Emission Scope Sharpener I (+20 coherencia al virus en Relic Analyzer I) y doble Inertial Stabilizer + doble Nanofiber para alinear en menos de 3 segundos y escapar de cazadores.',
    eft: `[Magnate, **CRelics Core t1]
Inertial Stabilizers I
Inertial Stabilizers I
Nanofiber Internal Structure I
Nanofiber Internal Structure I

Relic Analyzer I
5MN Microwarpdrive I

Core Probe Launcher I

Small Emission Scope Sharpener I
Small Emission Scope Sharpener I

Core Scanner Probe I x16`,
  },
  {
    id: 'exp-fit-magnate-data',
    title: 'Magnate **CData Core t1 (Especialista en Datos)',
    ship: 'Magnate',
    typeId: 29248,
    clone: 'alpha-omega',
    cloneLabel: 'ALPHA & OMEGA',
    environment: 'Null-Sec / Anomalías de Datos',
    estimatedCost: '~2.5M ISK',
    notes:
      'Tercera fragata de la doctrina T1, dedicada a sitios de datos revelados previamente. Equipa 2x Small Memetic Algorithm Bank I para maximizar la coherencia del Data Analyzer I sin mezclar rigs, manteniendo el costo del casco tan bajo que un solo contenedor cubre toda la nave.',
    eft: `[Magnate, **CData Core t1]
Inertial Stabilizers I
Inertial Stabilizers I
Nanofiber Internal Structure I
Nanofiber Internal Structure I

Data Analyzer I
5MN Microwarpdrive I

Core Probe Launcher I

Small Memetic Algorithm Bank I
Small Memetic Algorithm Bank I

Acolyte II x5

Core Scanner Probe I x16`,
  },
  {
    id: 'exp-fit-buzzard-covops',
    title: 'Buzzard Covert Ops (Evolución Omega Todo-en-Uno)',
    ship: 'Buzzard',
    typeId: 11192,
    clone: 'omega',
    cloneLabel: 'SOLO OMEGA',
    environment: 'Null-Sec & J-Space / Covert Ops Cloak II',
    estimatedCost: '~85M ISK',
    notes:
      'Referencia de progresión cuando pasas tu cuenta a Omega: permite warpear invisible con Covert Ops Cloaking Device II, usar analizadores Tech II (o el módulo integrado Zeugma) y eludir burbujas con Interdiction Nullifier I.',
    eft: `[Buzzard, Deepwell CovOps NullSec]
Inertial Stabilizers II
Nanofiber Internal Structure II
Nanofiber Internal Structure II

5MN Y-T8 Compact Microwarpdrive
Relic Analyzer II
Data Analyzer II
Scan Rangefinding Array II
Scan Pinpointing Array II

Covert Ops Cloaking Device II
Sisters Core Probe Launcher
Interdiction Nullifier I

Small Gravity Capacitor Upgrade II
Small Emission Scope Sharpener I

Sisters Core Scanner Probe x16`,
  },
];

export const EXPLORATION_SKILLS_BIBLE: SkillItem[] = [
  {
    name: 'Astrometrics',
    category: 'Escaneo & Sondas',
    alphaCap: 'Nivel III',
    omegaCap: 'Nivel V',
    clone: 'alpha-omega',
    effect:
      '+5% fuerza de escaneo de sondas, -5% desviación máxima y -5% tiempo de análisis por nivel. Habilidad troncal obligatoria para todo explorador.',
    priority: 'Crítica',
  },
  {
    name: 'Astrometric Rangefinding',
    category: 'Escaneo & Sondas',
    alphaCap: 'Nivel II',
    omegaCap: 'Nivel V',
    clone: 'alpha-omega',
    effect:
      '+5% fuerza de escaneo de las sondas por nivel. Es la skill más importante para poder llegar al 100% en señales cósmicas de Nivel IV y V.',
    priority: 'Crítica',
  },
  {
    name: 'Astrometric Pinpointing',
    category: 'Escaneo & Sondas',
    alphaCap: 'Nivel II',
    omegaCap: 'Nivel V',
    clone: 'alpha-omega',
    effect:
      '-5% error de desviación máxima de las sondas por nivel. Desbloquea el módulo Scan Pinpointing Array I.',
    priority: 'Alta',
  },
  {
    name: 'Astrometric Acquisition',
    category: 'Escaneo & Sondas',
    alphaCap: 'Nivel II',
    omegaCap: 'Nivel V',
    clone: 'alpha-omega',
    effect:
      '-5% tiempo de ciclo de escaneo de las sondas por nivel. Desbloquea el módulo Scan Acquisition Array I usado en la Heron.',
    priority: 'Alta',
  },
  {
    name: 'Archaeology',
    category: 'Hackeo (Reliquias & Datos)',
    alphaCap: 'Nivel III',
    omegaCap: 'Nivel V',
    clone: 'alpha-omega',
    effect:
      '+10 puntos de coherencia (vida) del virus por nivel al usar Relic Analyzer. Al Nivel V en Omega desbloquea el Relic Analyzer II (+10 fuerza de ataque extra).',
    priority: 'Crítica',
  },
  {
    name: 'Hacking',
    category: 'Hackeo (Reliquias & Datos)',
    alphaCap: 'Nivel III',
    omegaCap: 'Nivel V',
    clone: 'alpha-omega',
    effect:
      '+10 puntos de coherencia (vida) del virus por nivel al usar Data Analyzer. Al Nivel V en Omega desbloquea el Data Analyzer II.',
    priority: 'Crítica',
  },
  {
    name: 'Caldari Frigate & Amarr Frigate',
    category: 'Navegación & Cascos',
    alphaCap: 'Nivel IV',
    omegaCap: 'Nivel V',
    clone: 'alpha-omega',
    effect:
      '+7.5% fuerza de escaneo de sondas por nivel en Heron (Caldari) y Magnate (Amarr), además de +5 puntos de coherencia de virus en contenedores.',
    priority: 'Crítica',
  },
  {
    name: 'Evasive Maneuvering & Spaceship Command',
    category: 'Navegación & Cascos',
    alphaCap: 'Nivel III / IV',
    omegaCap: 'Nivel V',
    clone: 'alpha-omega',
    effect:
      'Reduce la inercia del casco (-5% y -2% por nivel), acelerando la entrada en warp de la Heron y la Magnate para escapar en menos de 3 segundos.',
    priority: 'Alta',
  },
  {
    name: 'Cloaking & Covert Ops',
    category: 'Supervivencia Avanzada (Omega)',
    alphaCap: 'Bloqueadas (0)',
    omegaCap: 'Nivel IV / V',
    clone: 'omega',
    effect:
      'Desbloquea el Covert Ops Cloaking Device II (warpear invisible) y las fragatas Tech II (Buzzard, Anathema, Helios, Cheetah) con bonificación de +10% fuerza de sondas por nivel.',
    priority: 'Especializada',
  },
];

export const EXPLORATION_EXTERNAL_TOOLS: {
  name: string;
  category: string;
  url: string;
  description: string;
}[] = [
  {
    name: 'Pathfinder / Tripwire / GalaxyFinder',
    category: 'Mapeo de Cadenas de Wormholes',
    url: 'https://wiki.eveuniversity.org/Wormhole_Space',
    description:
      'Mapas colaborativos de terceros que complementan tus Bookmarks de corporación dibujando el árbol de conexiones entre sistemas K-Space y J-Space.',
  },
  {
    name: 'Anoikis (Base de Datos J-Space)',
    category: 'Inteligencia de Sistemas WH',
    url: 'http://anoik.is/',
    description:
      'Permite introducir el código J-123456 de un sistema Wormhole para consultar su clase (C1–C6), efectos ambientales, estáticos y anomalías.',
  },
  {
    name: 'DOTLAN EveMaps & Gatecamp Check',
    category: 'Rutas y Auditoría de Gatecamps',
    url: 'https://evemaps.dotlan.net/',
    description:
      'Complemento externo al mapa F10 para revisar topología de regiones, saltos y alertas en tiempo real de gatecamps en cuellos de botella.',
  },
  {
    name: 'zKillboard',
    category: 'Inteligencia PvP en Tiempo Real',
    url: 'https://zkillboard.com/',
    description:
      'Verifica qué naves exactamente han destruido en un sistema con muertes recientes en el mapa F10 (sabrás si fue una flota de paso o un Sabre/Astero campeando reliquias).',
  },
  {
    name: 'Janice (Tasador de Botín)',
    category: 'Valoración de Reliquias y Deepflow',
    url: 'https://janice.e-351.com/',
    description:
      'Pega el contenido de tu bodega tras limpiar sitios de reliquias, datos o cajas de Deepflow Rift para calcular su valor exacto a precio Jita Buy/Sell o Buyback de alianza.',
  },
];
