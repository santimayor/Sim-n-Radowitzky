import { getPamphletsForAct } from './pamphlets';
import { ActDefinition, ActId } from './types';

export const TITLE_BACKDROP_URL =
  '/src/assets/images/title_buenos_aires_1909_1795110416428.jpg';

export const ACTS: Record<ActId, ActDefinition> = {
  1: {
    id: 1,
    roman: 'Acto I',
    title: 'La Semana Roja',
    subtitle: 'Plaza Lorea bajo el fuego',
    dateLabel: '1 de Mayo de 1909',
    locationLabel: 'Buenos Aires · Plaza Lorea',
    backdropUrl: '/src/assets/images/act1_semana_roja_1909_1795110415706.jpg',
    historicalBrief:
      'El 1° de mayo convocado por la FORA reúne a miles de trabajadores en Plaza Lorea. Cuando Ramón Falcón ordena la carga policial, los obreros resisten con adoquines y barricadas.',
    objectiveSummary:
      'Auxilia a los 3 heridos, reagrupa la columna obrera, levanta barricadas, abre el cordón policial y pon en marcha la rotativa de La Protesta.',
    palette: {
      skyTop: '#16120f',
      skyBottom: '#2d2118',
      ground: '#1c1714',
      platform: '#322922',
      platformTrim: '#7a5d43',
      accent: '#c82828',
      lampGlow: '#e09f3e',
    },
    worldWidth: 6400,
    spawn: { x: 100, y: 540 },
    openingDialogue: [
      {
        speaker: 'compa',
        name: 'Delegado de la FORA',
        role: 'Columna obrera · Plaza Lorea',
        text: '¡Simón! La columna está en la plaza con las banderas rojas, pero el comisario Falcón mandó cerrar las esquinas con policía y caballería.',
      },
      {
        speaker: 'simon',
        name: 'Simón Radowitzky',
        role: 'Militante anarquista, 18 años',
        text: 'Recojamos adoquines del empedrado (Q para arrojar, F para golpear de cerca). Reagrupemos a los compañeros detrás de las barricadas para resistir juntos.',
      },
    ],
    closingDialogue: [
      {
        speaker: 'compa',
        name: 'Tipógrafo clandestino',
        role: 'Taller de La Protesta',
        text: '¡En marcha! La edición de huelga general ya sale a la calle y paraliza toda Buenos Aires. Los muertos de hoy claman justicia en cada taller y cada puerto.',
      },
      {
        speaker: 'simon',
        name: 'Simón Radowitzky',
        role: 'Buenos Aires, mayo de 1909',
        text: 'Vi caer a nuestros hermanos bajo los sables de Falcón. Si el Estado responde con plomo, el pueblo tiene derecho a defenderse.',
      },
    ],
    platforms: [
      { id: 'g1', x: 0, y: 600, w: 6400, h: 140, kind: 'ground' },

      // Zona 1: Plaza Lorea y primeras barricadas obreras
      { id: 'b1_1', x: 350, y: 530, w: 120, h: 70, kind: 'barricade', propStyle: 'cart', grabbable: true },
      { id: 'a1_1', x: 540, y: 445, w: 210, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'b1_2', x: 840, y: 515, w: 130, h: 85, kind: 'barricade', propStyle: 'kiosk', grabbable: true },
      { id: 'a1_2', x: 1060, y: 425, w: 220, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'a1_3', x: 1350, y: 345, w: 210, h: 22, kind: 'roof', grabbable: true, oneWay: true },

      // Zona 2: Combate en barricadas de la FORA
      { id: 'b1_3', x: 1740, y: 520, w: 130, h: 80, kind: 'barricade', propStyle: 'cobble_barricade', grabbable: true },
      { id: 'r1_1', x: 1940, y: 435, w: 290, h: 24, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r1_2', x: 2290, y: 345, w: 240, h: 24, kind: 'roof', grabbable: true, oneWay: true },
      { id: 'r1_3', x: 2590, y: 440, w: 260, h: 24, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'b1_4', x: 2940, y: 520, w: 140, h: 80, kind: 'barricade', propStyle: 'wagon', grabbable: true },

      // Zona 3: Tejados hacia Congreso y cordón policial
      { id: 's1_1', x: 3280, y: 495, w: 180, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 's1_2', x: 3540, y: 405, w: 220, h: 22, kind: 'roof', grabbable: true, oneWay: true },
      { id: 's1_3', x: 3840, y: 325, w: 250, h: 22, kind: 'roof', grabbable: true, oneWay: true },
      { id: 'b1_5', x: 4170, y: 515, w: 140, h: 85, kind: 'barricade', propStyle: 'cobble_barricade', grabbable: true },
      { id: 's1_4', x: 4380, y: 430, w: 230, h: 22, kind: 'balcony', grabbable: true, oneWay: true },

      // Zona 4: Retirada final por Avenida de Mayo
      { id: 'f1_1', x: 4840, y: 515, w: 120, h: 85, kind: 'barricade', propStyle: 'kiosk', grabbable: true },
      { id: 'f1_2', x: 5050, y: 430, w: 220, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'f1_3', x: 5340, y: 350, w: 220, h: 22, kind: 'roof', grabbable: true, oneWay: true },
      { id: 'f1_4', x: 5640, y: 445, w: 230, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'f1_5', x: 5940, y: 520, w: 120, h: 80, kind: 'barricade', propStyle: 'cart', grabbable: true },
    ],
    shadows: [
      { id: 'sh1_1', x: 235, y: 495, w: 95, h: 105, label: 'Zaguán' },
      { id: 'sh1_2', x: 1620, y: 495, w: 95, h: 105, label: 'Arco' },
      { id: 'sh1_3', x: 3140, y: 495, w: 100, h: 105, label: 'Portón' },
      { id: 'sh1_4', x: 4720, y: 495, w: 95, h: 105, label: 'Zaguán' },
    ],
    guards: [
      { id: 'p1_1', x: 740, y: 600, minX: 510, maxX: 820, speed: 85, visionRange: 195, dir: -1, kind: 'police', hp: 2 },
      { id: 'p1_2', x: 1170, y: 425, minX: 1075, maxX: 1265, speed: 75, visionRange: 165, dir: -1, kind: 'police', hp: 2 },
      // Pelotón policial en Zona 2 (frente a la barricada de la FORA)
      { id: 'p1_3', x: 2120, y: 600, minX: 1980, maxX: 2420, speed: 95, visionRange: 210, dir: -1, kind: 'police', hp: 3 },
      { id: 'p1_3b', x: 2380, y: 600, minX: 2140, maxX: 2660, speed: 92, visionRange: 205, dir: -1, kind: 'police', hp: 2 },
      { id: 'p1_3c', x: 2660, y: 600, minX: 2360, maxX: 2880, speed: 96, visionRange: 215, dir: -1, kind: 'police', hp: 3, hasShield: true },
      { id: 'p1_3d', x: 2840, y: 600, minX: 2560, maxX: 2930, speed: 96, visionRange: 210, dir: 1, kind: 'police', hp: 2 },
      { id: 'p1_4', x: 2100, y: 435, minX: 1960, maxX: 2210, speed: 80, visionRange: 170, dir: 1, kind: 'police', hp: 2 },
      { id: 'p1_5', x: 2710, y: 440, minX: 2610, maxX: 2830, speed: 85, visionRange: 175, dir: -1, kind: 'police', hp: 2 },
      // Cordón policial reforzado en Zona 3 (Congreso)
      { id: 'p1_6', x: 3520, y: 600, minX: 3340, maxX: 3860, speed: 98, visionRange: 220, dir: -1, kind: 'police', hp: 3, hasShield: true },
      { id: 'p1_6b', x: 3840, y: 600, minX: 3560, maxX: 4160, speed: 98, visionRange: 215, dir: -1, kind: 'police', hp: 3 },
      { id: 'p1_6c', x: 4390, y: 600, minX: 4330, maxX: 4580, speed: 102, visionRange: 235, dir: -1, kind: 'police', hp: 3, isShooter: true },
      { id: 'p1_7', x: 3960, y: 325, minX: 3860, maxX: 4070, speed: 85, visionRange: 170, dir: -1, kind: 'police', hp: 2 },
      { id: 'p1_8', x: 5180, y: 600, minX: 4980, maxX: 5560, speed: 108, visionRange: 240, dir: -1, kind: 'police', hp: 3, isShooter: true },
      { id: 'p1_9', x: 5760, y: 445, minX: 5660, maxX: 5850, speed: 90, visionRange: 175, dir: -1, kind: 'police', hp: 2 },
    ],
    hazards: [
      { id: 'haz1_1', x: 1120, y: 582, w: 68, h: 18, kind: 'barbed_wire', label: 'Vallado de púas' },
      { id: 'haz1_2', x: 3740, y: 582, w: 72, h: 18, kind: 'barbed_wire', label: 'Vallado de púas' },
    ],
    allies: [
      // Manifestantes iniciales en Plaza Lorea con banderas rojas y adoquines
      { id: 'w1_1', x: 200, y: 600, minX: 140, maxX: 330, kind: 'banner', rallied: true, hasFlag: true },
      { id: 'w1_2', x: 485, y: 600, minX: 470, maxX: 820, kind: 'fighter', rallied: true },
      { id: 'w1_2b', x: 650, y: 600, minX: 500, maxX: 830, kind: 'banner', rallied: true, hasFlag: true },
      { id: 'w1_3', x: 1020, y: 600, minX: 980, maxX: 1480, kind: 'fighter', rallied: true },
      { id: 'w1_3b', x: 1290, y: 600, minX: 1180, maxX: 1580, kind: 'fighter', rallied: false, hasFlag: true },
      // Escuadra de trabajadores detrás de la barricada esperando reagrupamiento en Zona 2
      { id: 'w1_4', x: 1875, y: 600, minX: 1840, maxX: 2910, kind: 'fighter', rallied: false, hasFlag: true },
      { id: 'w1_5', x: 1910, y: 600, minX: 1850, maxX: 2910, kind: 'fighter', rallied: false },
      { id: 'w1_5b', x: 1945, y: 600, minX: 1860, maxX: 2910, kind: 'fighter', rallied: false },
      // Grupo en Zona 3 frente al cordón policial del Congreso
      { id: 'w1_6', x: 3225, y: 600, minX: 3200, maxX: 4580, kind: 'fighter', rallied: false, hasFlag: true },
      { id: 'w1_6b', x: 3260, y: 600, minX: 3210, maxX: 4580, kind: 'fighter', rallied: false },
      // Columna final en Avenida de Mayo rumbo a la imprenta
      { id: 'w1_7', x: 4980, y: 600, minX: 4970, maxX: 5880, kind: 'fighter', rallied: true },
      { id: 'w1_8', x: 5030, y: 600, minX: 4970, maxX: 5880, kind: 'fighter', rallied: false, hasFlag: true },
    ],
    cavalry: [
      { id: 'cav1', laneY: 600, triggerX: 600, startX: 1580, endX: 480, dir: -1, speed: 415, cooldown: 5.0 },
      { id: 'cav2', laneY: 600, triggerX: 2420, startX: 3120, endX: 1880, dir: -1, speed: 435, cooldown: 4.8 },
      { id: 'cav3', laneY: 600, triggerX: 5000, startX: 6150, endX: 4880, dir: -1, speed: 455, cooldown: 4.2 },
    ],
    searchlights: [],
    interactables: [
      { id: 'sp1_1', x: 300, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger adoquines (+3)' },
      { id: 'sp1_1b', x: 995, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger adoquines (+3)' },
      { id: 'bar1_1', x: 1055, y: 530, w: 58, h: 70, kind: 'barricade_build', label: 'Levantar barricada obrera contra la caballería' },
      { id: 'com1_1', x: 1430, y: 295, w: 40, h: 50, kind: 'comrade', label: 'Auxiliar al compañero herido' },
      { id: 'hist1_banner', x: 1715, y: 550, w: 38, h: 50, kind: 'historic_object', label: 'Alzar la bandera caída de la FORA' },
      { id: 'sp1_2', x: 1830, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger adoquines (+3)' },
      { id: 'com1_2', x: 2390, y: 295, w: 40, h: 50, kind: 'comrade', label: 'Rescatar al compañero caído' },
      { id: 'bar1_2', x: 2480, y: 530, w: 58, h: 70, kind: 'barricade_build', label: 'Reforzar barricada contra la caballería' },
      { id: 'med1_1', x: 2985, y: 490, w: 34, h: 30, kind: 'medkit', label: 'Botiquín de campaña (+2 Vitalidad)' },
      { id: 'sp1_2b', x: 3250, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger adoquines (+3)' },
      { id: 'com1_3', x: 3630, y: 355, w: 40, h: 50, kind: 'comrade', label: 'Rescatar al tipógrafo herido' },
      { id: 'lev1_cordon', x: 4480, y: 380, w: 42, h: 50, kind: 'lever', label: 'Abrir paso en el cordón policial', targetGateId: 'gate_cordon' },
      { id: 'sp1_3', x: 4780, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger adoquines (+3)' },
      { id: 'med1_2', x: 5130, y: 400, w: 34, h: 30, kind: 'medkit', label: 'Botiquín de campaña (+2 Vitalidad)' },
      { id: 'sp1_4', x: 5620, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger adoquines (+3)' },
      { id: 'press1_1', x: 6110, y: 470, w: 175, h: 130, kind: 'printing_press', label: 'Poner en marcha la rotativa en el taller de La Protesta' },
    ],
    gates: [
      { id: 'gate_cordon', x: 4650, y: 140, w: 28, h: 460, open: false },
    ],
    checkpoints: [
      { id: 'cp1_1', x: 100, y: 600, sceneName: 'Plaza Lorea' },
      { id: 'cp1_2', x: 1660, y: 600, sceneName: 'Barricada de la FORA' },
      { id: 'cp1_3', x: 3180, y: 600, sceneName: 'Cordón del Congreso' },
      { id: 'cp1_4', x: 4760, y: 600, sceneName: 'Avenida de Mayo' },
    ],
    dialogueTriggers: [
      {
        id: 'dt1_1',
        x: 1750,
        lines: [
          {
            speaker: 'compa',
            name: 'Obrera textil',
            role: 'Barricada de la FORA',
            text: '¡Simón, pulsa E junto a nosotros para reagrupar la columna y refuerza la barricada más adelante contra la caballería! Unidos podremos contener a la policía.',
          },
        ],
        alliesAlreadyRalliedLines: [
          {
            speaker: 'compa',
            name: 'Obrera textil',
            role: 'Barricada de la FORA',
            text: '¡Alzaste la bandera de la FORA y ya nos reagrupamos al combate, Simón! Avanzamos frente al pelotón policial; más adelante refuerza la barricada contra las cargas de caballería.',
          },
        ],
      },
      {
        id: 'dt1_2',
        x: 3200,
        lines: [
          {
            speaker: 'narrator',
            name: 'Crónica de Mayo',
            role: '1° de Mayo de 1909',
            text: 'La policía bloquea la calzada abajo. Sube a las cornisas para liberar el cerrojo tras auxiliar a los heridos mientras los trabajadores sostienen la avenida.',
          },
        ],
      },
    ],
    dilemmas: [
      {
        id: 'dil1_barricada',
        triggerX: 1525,
        actLabel: 'Acto I · 1° de Mayo de 1909 · Plaza Lorea',
        title: 'Asamblea de emergencia en la barricada',
        context:
          'Los sables de la caballería rompen la manifestación mientras varios compañeros caen heridos entre los zaguanes y la imprenta clandestina espera la consigna de huelga general.',
        choices: [
          {
            id: 'cubrir_heridos',
            label: 'Cubrir la retirada y repartir auxilio',
            summary:
              'Entregas adoquines propios a la columna obrera y organizas camillas improvisadas entre los carros para proteger a los rezagados.',
            consequenceHint: '-2 adoquines · +1 Vitalidad (y máx. +1) · Apoyo obrero un 30% más rápido',
          },
          {
            id: 'forzar_imprenta',
            label: 'Abrir brecha hacia La Protesta',
            summary:
              'Recoges piedras de reserva y priorizas romper el cerco policial antes de que el Escuadrón tome Avenida de Mayo.',
            consequenceHint: '+4 adoquines, estamina plena y +10% de agilidad · +25% alerta policial',
          },
        ],
      },
    ],
    pamphlets: getPamphletsForAct(1),
  },

  2: {
    id: 2,
    roman: 'Acto II',
    title: 'Callao y Quintana',
    subtitle: 'Justicia en la avenida',
    dateLabel: '14 de Noviembre de 1909',
    locationLabel: 'Buenos Aires · Recoleta',
    backdropUrl: '/src/assets/images/act2_callao_morning_1909_1795133774341.jpg',
    historicalBrief:
      'La mañana del 14 de noviembre de 1909, seis meses después de la Semana Roja, Simón vigila el cruce de Callao y Quintana. A plena luz del día debe cubrirse tras columnas, quioscos y coches detenidos, recoger el artefacto y aguardar el regreso del carruaje de Falcón.',
    objectiveSummary:
      'Mézclate entre quioscos y transeúntes, recoge el artefacto en la mansarda, reduce a la escolta al paso del coche y resiste la persecución por Ayacucho.',
    palette: {
      skyTop: '#6b8ea8',
      skyBottom: '#cbd8e0',
      ground: '#2b2621',
      platform: '#4b443d',
      platformTrim: '#a08762',
      accent: '#c82828',
      lampGlow: '#e8a848',
    },
    worldWidth: 6600,
    spawn: { x: 100, y: 540 },
    carriage: {
      startX: 3720,
      endX: 4820,
      y: 600,
      speed: 185,
    },
    openingDialogue: [
      {
        speaker: 'compa',
        name: 'Canillita de La Protesta',
        role: 'Esquina de Callao',
        text: 'Simón, duplicaron las rondas esta mañana en Recoleta. Camina calmo cerca de los quioscos o agáchate tras columnas y carruajes; correr o trepar a plena luz levantará sospechas de inmediato.',
      },
      {
        speaker: 'simon',
        name: 'Simón Radowitzky',
        role: '14 de noviembre de 1909 · Mañana',
        text: 'El paquete aguarda en lo alto de las mansardas. Antes del mediodía regresará el coche de Falcón del sepelio por Callao y Quintana.',
      },
    ],
    closingDialogue: [
      {
        speaker: 'narrator',
        name: 'Edición Extra',
        role: '14 de Noviembre de 1909',
        text: 'El estruendo sacude la mañana de Recoleta. El responsable de la Semana Roja cae fulminado. Simón huye entre las calles y tejados antes de ser cercado tras una intensa persecución.',
      },
      {
        speaker: 'simon',
        name: 'Simón Radowitzky',
        role: 'Ante el tribunal',
        text: 'Lo hice por mis hermanos obreros asesinados en Plaza Lorea. Me condenan a cadena perpetua en Ushuaia, pero la idea no se encierra.',
      },
    ],
    platforms: [
      { id: 'g2', x: 0, y: 600, w: 6600, h: 140, kind: 'ground' },

      // Zona 1: Avenida Callao matinal
      { id: 'p2_1', x: 360, y: 505, w: 180, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'p2_2', x: 610, y: 415, w: 220, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'p2_3', x: 910, y: 500, w: 190, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'p2_4', x: 1180, y: 415, w: 230, h: 22, kind: 'roof', grabbable: true, oneWay: true },
      { id: 'p2_5', x: 1490, y: 505, w: 180, h: 22, kind: 'balcony', grabbable: true, oneWay: true },

      // Zona 2: Mansardas altas & depósito del artefacto
      { id: 'p2_6', x: 1900, y: 500, w: 180, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'p2_7', x: 2150, y: 410, w: 240, h: 22, kind: 'roof', grabbable: true, oneWay: true },
      { id: 'p2_8', x: 2470, y: 325, w: 240, h: 24, kind: 'roof', grabbable: true, oneWay: true },
      { id: 'p2_9', x: 2790, y: 245, w: 230, h: 24, kind: 'roof', grabbable: true, oneWay: true },
      { id: 'p2_10', x: 3100, y: 345, w: 250, h: 24, kind: 'roof', grabbable: true, oneWay: true },
      { id: 'p2_11', x: 3420, y: 455, w: 180, h: 22, kind: 'balcony', grabbable: true, oneWay: true },

      // Zona 3: Cruce Callao y Quintana (intercepción del carruaje)
      { id: 'p2_12', x: 3820, y: 485, w: 230, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'p2_13', x: 4140, y: 415, w: 230, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'p2_14', x: 4460, y: 485, w: 230, h: 22, kind: 'balcony', grabbable: true, oneWay: true },

      // Zona 4: Obra en construcción de Ayacucho y fuga por los tejados
      { id: 'p2_15', x: 5040, y: 505, w: 180, h: 22, kind: 'balcony', propStyle: 'scaffold', grabbable: true, oneWay: true },
      { id: 'p2_16', x: 5300, y: 415, w: 220, h: 22, kind: 'roof', propStyle: 'scaffold', grabbable: true, oneWay: true },
      { id: 'p2_17', x: 5600, y: 335, w: 220, h: 22, kind: 'roof', propStyle: 'scaffold', grabbable: true, oneWay: true },
      { id: 'p2_18', x: 5900, y: 435, w: 220, h: 22, kind: 'balcony', propStyle: 'scaffold', grabbable: true, oneWay: true },
      { id: 'p2_19', x: 6180, y: 515, w: 140, h: 85, kind: 'barricade', propStyle: 'wagon', grabbable: true },
    ],
    shadows: [
      { id: 'sh2_1', x: 220, y: 488, w: 96, h: 112, label: 'Columna', coverKind: 'column' },
      { id: 'sh2_2', x: 785, y: 504, w: 122, h: 96, label: 'Coche', coverKind: 'carriage' },
      { id: 'sh2_3', x: 1740, y: 488, w: 96, h: 112, label: 'Columna', coverKind: 'column' },
      { id: 'sh2_4', x: 3680, y: 492, w: 108, h: 108, label: 'Quiosco', coverKind: 'kiosk' },
      { id: 'sh2_5', x: 4350, y: 504, w: 122, h: 96, label: 'Carruaje', coverKind: 'carriage' },
      { id: 'sh2_6', x: 4920, y: 488, w: 96, h: 112, label: 'Columna', coverKind: 'column' },
    ],
    guards: [
      { id: 'g2_1', x: 520, y: 600, minX: 340, maxX: 760, speed: 88, visionRange: 220, dir: 1, kind: 'police', hp: 2 },
      { id: 'g2_2', x: 1180, y: 600, minX: 920, maxX: 1680, speed: 98, visionRange: 230, dir: -1, kind: 'police', hp: 2 },
      // Destacamento policial en Zona 2 (Avenida Callao bajo las mansardas)
      { id: 'g2_2b', x: 2140, y: 600, minX: 1960, maxX: 2560, speed: 94, visionRange: 215, dir: -1, kind: 'police', hp: 2 },
      { id: 'g2_2c', x: 2640, y: 600, minX: 2380, maxX: 2980, speed: 96, visionRange: 220, dir: -1, kind: 'police', hp: 3, hasShield: true },
      { id: 'g2_3', x: 2270, y: 410, minX: 2170, maxX: 2370, speed: 78, visionRange: 185, dir: 1, kind: 'police', hp: 2 },
      { id: 'g2_4', x: 2600, y: 325, minX: 2490, maxX: 2690, speed: 82, visionRange: 185, dir: -1, kind: 'police', hp: 2 },
      { id: 'g2_5', x: 3200, y: 600, minX: 2820, maxX: 3580, speed: 102, visionRange: 245, dir: -1, kind: 'police', hp: 3, isShooter: true },
      // Escolta reforzada en Callao y Quintana
      { id: 'g2_6', x: 4050, y: 600, minX: 3800, maxX: 4320, speed: 95, visionRange: 220, dir: -1, kind: 'police', hp: 2, isEscort: true },
      { id: 'g2_7b', x: 4340, y: 600, minX: 4060, maxX: 4600, speed: 96, visionRange: 220, dir: -1, kind: 'police', hp: 3, isEscort: true },
      { id: 'g2_7', x: 4620, y: 600, minX: 4460, maxX: 4840, speed: 98, visionRange: 235, dir: 1, kind: 'police', hp: 2, isEscort: true, isShooter: true },
      { id: 'g2_8', x: 5450, y: 600, minX: 5040, maxX: 6080, speed: 114, visionRange: 240, dir: -1, kind: 'police', hp: 3, hasShield: true },
      { id: 'g2_9', x: 5710, y: 335, minX: 5620, maxX: 5800, speed: 86, visionRange: 180, dir: 1, kind: 'police', hp: 2 },
      { id: 'g2_10', x: 5920, y: 600, minX: 5480, maxX: 6140, speed: 118, visionRange: 255, dir: -1, kind: 'police', hp: 3, isShooter: true },
      { id: 'g2_11', x: 6010, y: 435, minX: 5920, maxX: 6100, speed: 90, visionRange: 190, dir: -1, kind: 'police', hp: 2 },
      { id: 'g2_12', x: 6380, y: 600, minX: 6340, maxX: 6500, speed: 120, visionRange: 235, dir: -1, kind: 'police', hp: 3 },
    ],
    hazards: [
      { id: 'haz2_1', x: 2280, y: 582, w: 68, h: 18, kind: 'barbed_wire', label: 'Zanja de obra' },
      { id: 'haz2_2', x: 5210, y: 582, w: 74, h: 18, kind: 'barbed_wire', label: 'Valla de obra' },
    ],
    allies: [
      // Canillita aliado en Callao y células obreras en Recoleta
      { id: 'w2_1', x: 165, y: 600, minX: 110, maxX: 240, kind: 'lookout', rallied: true },
      { id: 'w2_2', x: 1820, y: 600, minX: 1780, maxX: 3580, kind: 'fighter', rallied: false },
      { id: 'w2_2b', x: 1852, y: 600, minX: 1790, maxX: 3580, kind: 'fighter', rallied: false },
      { id: 'w2_3', x: 3630, y: 600, minX: 3590, maxX: 4840, kind: 'fighter', rallied: false },
      { id: 'w2_3b', x: 3662, y: 600, minX: 3600, maxX: 4840, kind: 'lookout', rallied: false },
    ],
    cavalry: [],
    searchlights: [],
    interactables: [
      { id: 'sp2_1', x: 270, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger adoquines (+3)' },
      { id: 'hist2_newsstand', x: 548, y: 542, w: 54, h: 58, kind: 'historic_object', label: 'Consultar edición matinal en el puesto de diarios' },
      { id: 'sp2_1b', x: 1040, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger adoquines (+3)' },
      { id: 'hist2_clock', x: 1690, y: 498, w: 34, h: 102, kind: 'historic_object', label: 'Comprobar el reloj de la esquina (11:30 hs)' },
      { id: 'sp2_2', x: 1855, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger adoquines (+3)' },
      { id: 'hist2_memorial', x: 2805, y: 195, w: 42, h: 50, kind: 'historic_object', label: 'Leer recorte de los caídos en Plaza Lorea' },
      {
        id: 'bomb_pickup',
        x: 2925,
        y: 195,
        w: 40,
        h: 50,
        kind: 'bomb_stash',
        label: 'Recoger artefacto oculto',
        requiredForExit: true,
      },
      { id: 'med2_1', x: 3470, y: 425, w: 34, h: 30, kind: 'medkit', label: 'Botiquín de emergencia (+2 Vitalidad)' },
      { id: 'sp2_3', x: 3730, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger adoquines (+3)' },
      { id: 'sp2_4', x: 5000, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger adoquines (+3)' },
      { id: 'med2_2', x: 5360, y: 385, w: 34, h: 30, kind: 'medkit', label: 'Botiquín de emergencia (+2 Vitalidad)' },
      {
        id: 'exit2',
        x: 6415,
        y: 480,
        w: 115,
        h: 120,
        kind: 'exit_door',
        label: 'Afrontar el cerco policial en Ayacucho',
      },
    ],
    gates: [
      { id: 'gate_escape', x: 4900, y: 140, w: 28, h: 460, open: false },
    ],
    checkpoints: [
      { id: 'cp2_1', x: 100, y: 600, sceneName: 'Vigilancia en Callao' },
      { id: 'cp2_2', x: 1790, y: 600, sceneName: 'Mansardas de Recoleta' },
      { id: 'cp2_3', x: 3730, y: 600, sceneName: 'Cruce Callao y Quintana' },
      { id: 'cp2_4', x: 4970, y: 600, sceneName: 'Obra de Ayacucho y Fuga' },
    ],
    dialogueTriggers: [
      {
        id: 'dt2_1',
        x: 3710,
        lines: [
          {
            speaker: 'simon',
            name: 'Simón Radowitzky',
            role: 'Callao y Quintana',
            text: 'El coche de Falcón cruza Callao y Quintana por breves ventanas de tiempo. Distrae o reduce a su escolta de vanguardia antes de arrojar el artefacto con E.',
          },
        ],
      },
    ],
    dilemmas: [
      {
        id: 'dil2_fuga',
        triggerX: 4995,
        actLabel: 'Acto II · 14 de Noviembre de 1909 · Ayacucho',
        title: 'La fuga por Ayacucho',
        context:
          'El estruendo sacude Recoleta y los silbatos policiales cierran las esquinas. Ante ti se alzan los andamios de una obra en construcción junto a los callejones.',
        choices: [
          {
            id: 'fuga_andamios',
            label: 'Ganar altura por los andamios y mansardas',
            summary:
              'Trepas la estructura de madera de la obra para eludir los piquetes en la calzada, enfrentando a los vigilantes apostados arriba.',
            consequenceHint: '+10% agilidad y estamina plena · Guardia de la calzada frenada brevemente',
          },
          {
            id: 'fuga_callejones',
            label: 'Forzar paso a ras de calle por la obra',
            summary:
              'Aprovechas el tumulto y el carro volcado entre las vallas para abrirte camino directo por los callejones con adoquines de reserva.',
            consequenceHint: '+3 adoquines y +1 Vitalidad · Cerco policial más agresivo abajo',
          },
        ],
      },
    ],
    pamphlets: getPamphletsForAct(2),
  },

  3: {
    id: 3,
    roman: 'Acto III',
    title: 'La Fuga del Fin del Mundo',
    subtitle: 'Evasión del Penal de Ushuaia',
    dateLabel: 'Noviembre de 1918',
    locationLabel: 'Tierra del Fuego · Canal Beagle',
    backdropUrl: '/src/assets/images/act3_ushuaia_prison_1918_1795110415856.jpg',
    historicalBrief:
      'Nueve años de aislamiento en el presidio austral. Con ayuda de Apolinario Barrera y otros reclusos solidarios, Simón abre los tres pabellones bajo la ventisca rumbo al Canal Beagle.',
    objectiveSummary:
      'Sigue el mapa clandestino, abriga tu paso, sabotea reflectores o roba la llave de cada celador hasta abordar el bote en el Beagle.',
    palette: {
      skyTop: '#0b121a',
      skyBottom: '#182636',
      ground: '#16202b',
      platform: '#2a394a',
      platformTrim: '#8ca7be',
      accent: '#c82828',
      lampGlow: '#e8b964',
    },
    worldWidth: 6800,
    spawn: { x: 100, y: 540 },
    hasWarmthMechanic: true,
    openingDialogue: [
      {
        speaker: 'apolinario',
        name: 'Apolinario Barrera',
        role: 'Red de fuga · Ushuaia',
        text: 'Simón, en las pasarelas altas de los talleres dejamos el mapa clandestino de la fuga: consíguelo para saber qué celador lleva cada llave y dónde sabotear los reflectores.',
      },
      {
        speaker: 'simon',
        name: 'Simón Radowitzky',
        role: 'Recluso N.° 155 · Ushuaia',
        text: 'El frío corta el aliento. No nos alejemos demasiado de los braseros y esperemos el barrido de cada reflector antes de cruzar.',
      },
    ],
    closingDialogue: [
      {
        speaker: 'apolinario',
        name: 'Apolinario Barrera',
        role: 'Canal Beagle',
        text: '¡Sube al bote, Simón! Los remos están listos y la tormenta borra nuestras huellas en la nieve. ¡Zarpamos hacia aguas libres!',
      },
      {
        speaker: 'simon',
        name: 'Simón Radowitzky',
        role: 'Hacia la libertad',
        text: 'Ninguna cárcel del fin del mundo pudo doblegar nuestra voluntad. La solidaridad obrera volvió a abrir las rejas.',
      },
    ],
    platforms: [
      { id: 'g3', x: 0, y: 600, w: 6800, h: 140, kind: 'ice' },

      // Zona 1: Talleres y primer pabellón
      { id: 'p3_1', x: 370, y: 510, w: 180, h: 24, kind: 'stone', grabbable: true, oneWay: true },
      { id: 'p3_2', x: 620, y: 420, w: 220, h: 24, kind: 'stone', grabbable: true, oneWay: true },
      { id: 'p3_3', x: 920, y: 335, w: 210, h: 24, kind: 'stone', grabbable: true, oneWay: true },
      { id: 'p3_4', x: 1200, y: 460, w: 180, h: 24, kind: 'stone', grabbable: true, oneWay: true },

      // Zona 2: Patio central con reflector 1
      { id: 'p3_5', x: 1700, y: 520, w: 140, h: 80, kind: 'stone', grabbable: true },
      { id: 'p3_6', x: 1920, y: 430, w: 220, h: 24, kind: 'stone', grabbable: true, oneWay: true },
      { id: 'p3_7', x: 2220, y: 345, w: 240, h: 24, kind: 'stone', grabbable: true, oneWay: true },
      { id: 'p3_8', x: 2540, y: 440, w: 210, h: 24, kind: 'stone', grabbable: true, oneWay: true },
      { id: 'p3_9', x: 2840, y: 520, w: 140, h: 80, kind: 'stone', grabbable: true },

      // Zona 3: Muralla exterior bajo la ventisca y reflector 2
      { id: 'p3_10', x: 3260, y: 505, w: 180, h: 24, kind: 'ice', grabbable: true, oneWay: true },
      { id: 'p3_11', x: 3530, y: 415, w: 220, h: 24, kind: 'ice', grabbable: true, oneWay: true },
      { id: 'p3_12', x: 3840, y: 330, w: 240, h: 24, kind: 'ice', grabbable: true, oneWay: true },
      { id: 'p3_13', x: 4170, y: 435, w: 200, h: 24, kind: 'ice', grabbable: true, oneWay: true },
      { id: 'p3_14', x: 4460, y: 520, w: 140, h: 80, kind: 'ice', grabbable: true },

      // Zona 4: Acantilados del Canal Beagle y muelle de fuga
      { id: 'p3_15', x: 4920, y: 495, w: 190, h: 24, kind: 'ice', grabbable: true, oneWay: true },
      { id: 'p3_16', x: 5200, y: 405, w: 220, h: 24, kind: 'ice', grabbable: true, oneWay: true },
      { id: 'p3_17', x: 5510, y: 495, w: 190, h: 24, kind: 'ice', grabbable: true, oneWay: true },
      { id: 'p3_18', x: 5800, y: 520, w: 150, h: 80, kind: 'ice', grabbable: true },
      { id: 'p3_18b', x: 6025, y: 535, w: 68, h: 22, kind: 'ice', grabbable: true, oneWay: true },
      { id: 'p3_19', x: 6160, y: 575, w: 560, h: 35, kind: 'dock', grabbable: true },
    ],
    shadows: [
      { id: 'sh3_1', x: 240, y: 495, w: 100, h: 105, label: 'Taller' },
      { id: 'sh3_2', x: 1570, y: 495, w: 100, h: 105, label: 'Contrafuerte' },
      { id: 'sh3_3', x: 3120, y: 495, w: 100, h: 105, label: 'Muro norte' },
      { id: 'sh3_4', x: 4770, y: 495, w: 110, h: 105, label: 'Roca costera' },
    ],
    guards: [
      { id: 'w3_1', x: 640, y: 600, minX: 400, maxX: 980, speed: 86, visionRange: 205, dir: 1, kind: 'warden', hp: 2, keyGateId: 'gate_workshop' },
      // Guardia reforzada del Patio de Piedra (Zona 2)
      { id: 'w3_2a', x: 1940, y: 600, minX: 1865, maxX: 2220, speed: 92, visionRange: 210, dir: -1, kind: 'warden', hp: 3 },
      { id: 'w3_2', x: 2240, y: 600, minX: 1940, maxX: 2560, speed: 92, visionRange: 215, dir: -1, kind: 'warden', hp: 3, hasShield: true },
      { id: 'w3_2b', x: 2640, y: 600, minX: 2360, maxX: 2815, speed: 98, visionRange: 215, dir: 1, kind: 'warden', hp: 3, keyGateId: 'gate_yard' },
      { id: 'w3_3', x: 2340, y: 345, minX: 2240, maxX: 2440, speed: 78, visionRange: 170, dir: 1, kind: 'warden', hp: 2 },
      // Celadores de la Muralla Exterior (Zona 3)
      { id: 'w3_4a', x: 3480, y: 600, minX: 3300, maxX: 3820, speed: 94, visionRange: 215, dir: -1, kind: 'warden', hp: 3, hasShield: true },
      { id: 'w3_4', x: 3860, y: 600, minX: 3560, maxX: 4160, speed: 98, visionRange: 235, dir: -1, kind: 'warden', hp: 3, isShooter: true },
      { id: 'w3_4b', x: 4240, y: 600, minX: 3960, maxX: 4435, speed: 102, visionRange: 220, dir: 1, kind: 'warden', hp: 3, keyGateId: 'gate_outer' },
      { id: 'w3_5', x: 3960, y: 330, minX: 3860, maxX: 4060, speed: 82, visionRange: 175, dir: -1, kind: 'warden', hp: 2 },
      { id: 'w3_6', x: 5340, y: 600, minX: 4950, maxX: 5760, speed: 105, visionRange: 245, dir: -1, kind: 'warden', hp: 3, isShooter: true },
    ],
    hazards: [
      { id: 'haz3_1', x: 2070, y: 582, w: 68, h: 18, kind: 'barbed_wire', label: 'Alambre de púas' },
      { id: 'haz3_2', x: 3670, y: 582, w: 72, h: 18, kind: 'barbed_wire', label: 'Alambre de púas' },
      { id: 'haz3_3', x: 5975, y: 580, w: 165, h: 20, kind: 'cliff_gap', label: 'Escollo helado del Beagle' },
    ],
    allies: [
      // Reclusos solidarios en los talleres, patio central y muralla exterior
      { id: 'w3_ally1', x: 180, y: 600, minX: 120, maxX: 260, kind: 'prisoner', rallied: true },
      { id: 'w3_ally2', x: 1510, y: 600, minX: 1490, maxX: 2950, kind: 'prisoner', rallied: false },
      { id: 'w3_ally2b', x: 1545, y: 600, minX: 1500, maxX: 2950, kind: 'prisoner', rallied: false },
      { id: 'w3_ally3', x: 3145, y: 600, minX: 3120, maxX: 4590, kind: 'prisoner', rallied: false },
      { id: 'w3_ally3b', x: 3178, y: 600, minX: 3130, maxX: 4590, kind: 'prisoner', rallied: false },
    ],
    cavalry: [],
    searchlights: [
      {
        id: 'sl1',
        originX: 2180,
        originY: 130,
        groundY: 600,
        minAngle: -0.62,
        maxAngle: 0.58,
        sweepSpeed: 0.92,
        beamWidth: 120,
        phase: 0,
      },
      {
        id: 'sl2',
        originX: 3780,
        originY: 130,
        groundY: 600,
        minAngle: -0.64,
        maxAngle: 0.56,
        sweepSpeed: 1.05,
        beamWidth: 125,
        phase: 1.6,
      },
      {
        id: 'sl3',
        originX: 5380,
        originY: 135,
        groundY: 600,
        minAngle: -0.66,
        maxAngle: 0.54,
        sweepSpeed: 1.12,
        beamWidth: 125,
        phase: 2.9,
      },
    ],
    interactables: [
      { id: 'sp3_1', x: 295, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'hist3_map', x: 700, y: 370, w: 40, h: 50, kind: 'historic_object', label: 'Examinar mapa clandestino de la fuga' },
      { id: 'lev3_1', x: 1005, y: 285, w: 42, h: 50, kind: 'lever', label: 'Abrir reja de los talleres', targetGateId: 'gate_workshop' },
      { id: 'braz3_1', x: 1120, y: 550, w: 44, h: 50, kind: 'brazier', label: 'Calentarse en el brasero' },
      { id: 'hist3_coat', x: 1265, y: 410, w: 38, h: 50, kind: 'historic_object', label: 'Vestir chaquetón de celador oculto' },
      { id: 'sp3_2', x: 1620, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'fuse3_1', x: 2010, y: 380, w: 34, h: 50, kind: 'fusebox', label: 'Sabotear tablero del reflector sur', targetSearchlightId: 'sl1' },
      { id: 'lev3_2', x: 2320, y: 295, w: 42, h: 50, kind: 'lever', label: 'Abrir portón del patio', targetGateId: 'gate_yard' },
      { id: 'braz3_2', x: 2740, y: 550, w: 44, h: 50, kind: 'brazier', label: 'Calentarse en el brasero' },
      { id: 'med3_1', x: 2880, y: 490, w: 34, h: 30, kind: 'medkit', label: 'Botiquín de enfermería (+2 Vitalidad)' },
      { id: 'sp3_3', x: 3190, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'fuse3_2', x: 3615, y: 365, w: 34, h: 50, kind: 'fusebox', label: 'Sabotear tablero del reflector oeste', targetSearchlightId: 'sl2' },
      { id: 'lev3_3', x: 3940, y: 280, w: 42, h: 50, kind: 'lever', label: 'Abrir muralla exterior', targetGateId: 'gate_outer' },
      { id: 'braz3_3', x: 4380, y: 550, w: 44, h: 50, kind: 'brazier', label: 'Calentarse en el brasero' },
      { id: 'sp3_4', x: 4840, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'fuse3_3', x: 5000, y: 445, w: 34, h: 50, kind: 'fusebox', label: 'Sabotear tablero del reflector del Beagle', targetSearchlightId: 'sl3' },
      { id: 'med3_2', x: 5260, y: 375, w: 34, h: 30, kind: 'medkit', label: 'Botiquín de enfermería (+2 Vitalidad)' },
      { id: 'braz3_4', x: 5690, y: 550, w: 44, h: 50, kind: 'brazier', label: 'Calentarse en el brasero' },
      { id: 'boat_exit', x: 6460, y: 505, w: 110, h: 75, kind: 'escape_boat', label: 'Abordar el bote de Apolinario' },
    ],
    gates: [
      { id: 'gate_workshop', x: 1450, y: 140, w: 28, h: 460, open: false },
      { id: 'gate_yard', x: 3030, y: 140, w: 28, h: 460, open: false },
      { id: 'gate_outer', x: 4660, y: 140, w: 28, h: 460, open: false },
    ],
    checkpoints: [
      { id: 'cp3_1', x: 100, y: 600, sceneName: 'Talleres del Presidio' },
      { id: 'cp3_2', x: 1530, y: 600, sceneName: 'Patio de Piedra' },
      { id: 'cp3_3', x: 3100, y: 600, sceneName: 'Muralla y Ventisca' },
      { id: 'cp3_4', x: 4740, y: 600, sceneName: 'Acantilados del Beagle' },
    ],
    dialogueTriggers: [
      {
        id: 'dt3_1',
        x: 4745,
        lines: [
          {
            speaker: 'apolinario',
            name: 'Apolinario Barrera',
            role: 'Costa del Canal Beagle',
            text: '¡Ya casi salimos, Simón! El último reflector barre la escollera y los celadores patrullan la nieve. Calienta las manos en el brasero y corre al muelle.',
          },
        ],
      },
    ],
    dilemmas: [
      {
        id: 'dil3_presos',
        triggerX: 3090,
        actLabel: 'Acto III · Noviembre de 1918 · Pabellón Exterior',
        title: 'Las celdas del pabellón',
        context:
          'Al cruzar el portón hacia la muralla exterior, escuchas golpes apagados tras los cerrojos del anexo. Otros presos aguardan una señal para sumarse a la evasión bajo la ventisca.',
        choices: [
          {
            id: 'liberar_presos',
            label: 'Abrir las celdas y liberar a los presos',
            summary:
              'Descorres los pasadores del pabellón anexo para que más reclusos solidarios cubran el avance entre la muralla y los acantilados.',
            consequenceHint:
              '+3 presos aliados · +1 Vitalidad · Alerta y barrido de reflectores más intensos',
          },
          {
            id: 'sigilo_apolinario',
            label: 'Mantener el plan silencioso con Apolinario',
            summary:
              'Evitas el ruido de las rejas para no despertar a las torres de guardia y reservas munición para el cruce del Beagle.',
            consequenceHint:
              '+3 piedras y estamina plena · Disipa alertas y mantiene el ritmo normal de reflectores',
          },
        ],
      },
    ],
    pamphlets: getPamphletsForAct(3),
  },

  4: {
    id: 4,
    roman: 'Acto extra',
    title: 'Campaña por la liberación',
    subtitle: 'Frente solidario por el indulto (1920–1930)',
    dateLabel: '1920 – 1930',
    locationLabel: 'Boedo · Av. de Mayo · Plaza de Mayo',
    backdropUrl: '/src/assets/images/title_buenos_aires_1909_1795110416428.jpg',
    playerVariant: 'militante',
    ammoVariant: 'flyer',
    isExtraAct: true,
    historicalBrief:
      'Recapturado Simón Radowitzky en 1918, una militante obrera recorre los barrios y locales políticos para articular una campaña amplia por su libertad entre anarquistas, socialistas y comunistas frente al acoso de la Liga Patriótica.',
    objectiveSummary:
      'Distrae patrullas con volantes (Q), esquiva (C) o empuja (F), reúne las 3 adhesiones (FORA, Casa del Pueblo y Partido Comunista) y súmalas al mitin en Plaza de Mayo.',
    palette: {
      skyTop: '#151218',
      skyBottom: '#2d201c',
      ground: '#1a1514',
      platform: '#322723',
      platformTrim: '#8a6246',
      accent: '#c82828',
      lampGlow: '#e8a848',
    },
    worldWidth: 5140,
    spawn: { x: 100, y: 540 },
    openingDialogue: [
      {
        speaker: 'salvadora',
        name: 'Salvadora Medina Onrubia',
        role: 'Comité Pro-Presos Sociales · Imprenta de Boedo',
        text: 'Compañera, la fuga del Beagle cayó en Chile y volvieron a sepultar a Simón en Ushuaia. Las brigadas de la Liga Patriótica vigilan la salida con la policía.',
      },
      {
        speaker: 'militante',
        name: 'Militante obrera',
        role: 'Volanteo y agitación · Buenos Aires, década de 1920',
        text: 'Llevo fajos de volantes para desviar a las patrullas sin caer en choques frontales (Q / clic para arrojar volantes, C para esquive ágil, F para empujar de cerca).',
      },
      {
        speaker: 'salvadora',
        name: 'Salvadora Medina Onrubia',
        role: 'Comité Pro-Presos Sociales',
        text: 'Para arrancar el indulto no alcanzamos solos los anarquistas: junta el pliego de la FORA, pasa por la Casa del Pueblo socialista y suma al joven Partido Comunista antes de llevar las adhesiones al mitin en Plaza de Mayo.',
      },
    ],
    closingDialogue: [
      {
        speaker: 'militante',
        name: 'Militante obrera',
        role: 'Mitin en Plaza de Mayo',
        text: '¡Aquí están las adhesiones de talleres, estudiantes, anarquistas, socialistas y comunistas! Ni la Liga Patriótica ni los garrotes pudieron impedir el acto en Plaza de Mayo.',
      },
      {
        speaker: 'salvadora',
        name: 'Salvadora Medina Onrubia',
        role: '14 de abril de 1930',
        text: 'La movilización en la calle y la campaña pública vencieron veinte años de encierro austral: hoy se arrancó el indulto. Cuando el pueblo rompe el cerco en unidad solidaria, hasta los muros de Ushuaia ceden.',
      },
    ],
    platforms: [
      { id: 'g4', x: 0, y: 600, w: 5140, h: 140, kind: 'ground' },

      // Escena 1: Imprenta Clandestina · Boedo
      { id: 'b4_1', x: 280, y: 525, w: 120, h: 75, kind: 'barricade', propStyle: 'kiosk', grabbable: true, oneWay: true },
      { id: 'r4_1', x: 470, y: 445, w: 230, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_2', x: 770, y: 375, w: 240, h: 22, kind: 'roof', grabbable: true, oneWay: true },
      { id: 'b4_2', x: 1105, y: 505, w: 125, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_3', x: 1235, y: 410, w: 185, h: 22, kind: 'roof', grabbable: true, oneWay: true },

      // Escena 2: Av. de Mayo y Locales Obreros
      { id: 'b4_3', x: 1760, y: 520, w: 130, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_4', x: 1940, y: 435, w: 240, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_5', x: 2250, y: 365, w: 220, h: 22, kind: 'roof', grabbable: true, oneWay: true },
      { id: 'b4_4', x: 2630, y: 510, w: 140, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_6', x: 2820, y: 425, w: 230, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_7', x: 3115, y: 345, w: 180, h: 22, kind: 'roof', grabbable: true, oneWay: true },

      // Escena 3: Recovas hacia Plaza de Mayo
      { id: 'b4_5', x: 3480, y: 515, w: 120, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_8', x: 3590, y: 430, w: 190, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_9', x: 3625, y: 345, w: 210, h: 22, kind: 'roof', grabbable: true, oneWay: true },
      { id: 'r4_10', x: 4060, y: 515, w: 140, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_11', x: 4250, y: 435, w: 230, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_12', x: 4530, y: 515, w: 140, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
    ],
    shadows: [
      { id: 'sh4_1', x: 200, y: 495, w: 90, h: 105, label: 'Zaguán', coverKind: 'shadow' },
      { id: 'sh4_2', x: 675, y: 495, w: 95, h: 105, label: 'Kiosco', coverKind: 'kiosk' },
      { id: 'sh4_3', x: 1650, y: 495, w: 95, h: 105, label: 'Portón', coverKind: 'shadow' },
      { id: 'sh4_4', x: 2495, y: 495, w: 95, h: 105, label: 'Recova', coverKind: 'column' },
      { id: 'sh4_5', x: 3500, y: 495, w: 95, h: 105, label: 'Recova', coverKind: 'column' },
      { id: 'sh4_6', x: 4185, y: 495, w: 95, h: 105, label: 'Kiosco', coverKind: 'kiosk' },
    ],
    guards: [
      // Escena 1: Liga Patriótica y policía frente a la imprenta de Boedo
      { id: 'l4_1', x: 560, y: 600, minX: 400, maxX: 730, speed: 92, visionRange: 190, dir: -1, kind: 'liga', hp: 2 },
      { id: 'p4_1', x: 890, y: 600, minX: 750, maxX: 1010, speed: 84, visionRange: 185, dir: -1, kind: 'police', hp: 2 },
      { id: 'l4_2', x: 1290, y: 600, minX: 1120, maxX: 1450, speed: 96, visionRange: 200, dir: -1, kind: 'liga', hp: 2 },

      // Escena 2: Brigadas de la Liga rondando los locales socialista y comunista
      { id: 'l4_3', x: 1860, y: 600, minX: 1710, maxX: 2010, speed: 94, visionRange: 195, dir: 1, kind: 'liga', hp: 2 },
      { id: 'p4_2', x: 2320, y: 600, minX: 2140, maxX: 2540, speed: 90, visionRange: 205, dir: -1, kind: 'police', hp: 3 },
      { id: 'l4_4', x: 2820, y: 600, minX: 2630, maxX: 3000, speed: 98, visionRange: 205, dir: -1, kind: 'liga', hp: 2 },
      { id: 'p4_3', x: 2940, y: 425, minX: 2840, maxX: 3030, speed: 78, visionRange: 170, dir: -1, kind: 'police', hp: 2 },

      // Escena 3: Cerco combinado antes de Plaza de Mayo
      { id: 'l4_5', x: 3780, y: 600, minX: 3580, maxX: 4040, speed: 100, visionRange: 210, dir: -1, kind: 'liga', hp: 3, isShooter: true },
      { id: 'p4_4', x: 4240, y: 600, minX: 4030, maxX: 4480, speed: 94, visionRange: 215, dir: -1, kind: 'police', hp: 3, hasShield: true },
      { id: 'l4_6', x: 4600, y: 600, minX: 4400, maxX: 4700, speed: 102, visionRange: 215, dir: -1, kind: 'liga', hp: 2 },
    ],
    allies: [],
    cavalry: [],
    searchlights: [],
    interactables: [
      { id: 'sp4_1', x: 320, y: 490, w: 34, h: 35, kind: 'stone_pile', label: 'Recoger fajos de volantes (+4)' },
      {
        id: 'coal4_fora',
        x: 985,
        y: 510,
        w: 80,
        h: 90,
        kind: 'coalition_stop',
        label: 'Reunir pliegos de la FORA con Salvadora',
      },
      { id: 'lev4_1', x: 1315, y: 360, w: 42, h: 50, kind: 'lever', label: 'Abrir paso hacia Av. de Mayo', targetGateId: 'gate4_1' },

      { id: 'sp4_2', x: 1805, y: 485, w: 34, h: 35, kind: 'stone_pile', label: 'Recoger fajos de volantes (+4)' },
      {
        id: 'coal4_ps',
        x: 2015,
        y: 510,
        w: 88,
        h: 90,
        kind: 'coalition_stop',
        label: 'Entrar a la Casa del Pueblo (Partido Socialista)',
      },
      { id: 'med4_1', x: 2350, y: 335, w: 34, h: 30, kind: 'medkit', label: 'Botiquín solidario (+2 Vitalidad)' },
      {
        id: 'coal4_pc',
        x: 3045,
        y: 510,
        w: 88,
        h: 90,
        kind: 'coalition_stop',
        label: 'Sumar adhesión en el local del Partido Comunista (1918)',
      },
      { id: 'lev4_2', x: 3195, y: 295, w: 42, h: 50, kind: 'lever', label: 'Abrir recovas hacia Plaza de Mayo', targetGateId: 'gate4_2' },

      { id: 'sp4_3', x: 3670, y: 395, w: 34, h: 35, kind: 'stone_pile', label: 'Recoger fajos de volantes (+4)' },
      { id: 'med4_2', x: 4360, y: 405, w: 34, h: 30, kind: 'medkit', label: 'Botiquín solidario (+2 Vitalidad)' },
      { id: 'sp4_4', x: 4580, y: 480, w: 34, h: 35, kind: 'stone_pile', label: 'Recoger fajos de volantes (+4)' },
      {
        id: 'exit4_plaza',
        x: 4845,
        y: 495,
        w: 90,
        h: 105,
        kind: 'exit_door',
        label: 'Sumar pliegos al mitin en Plaza de Mayo',
      },
    ],
    gates: [
      { id: 'gate4_1', x: 1490, y: 140, w: 28, h: 460, open: false },
      { id: 'gate4_2', x: 3350, y: 140, w: 28, h: 460, open: false },
    ],
    checkpoints: [
      { id: 'cp4_1', x: 100, y: 600, sceneName: 'Imprenta Clandestina · Boedo' },
      { id: 'cp4_2', x: 1580, y: 600, sceneName: 'Av. de Mayo y Locales Obreros' },
      { id: 'cp4_3', x: 3440, y: 600, sceneName: 'Recovas hacia Plaza de Mayo' },
    ],
    dialogueTriggers: [
      {
        id: 'dt4_liga',
        x: 430,
        lines: [
          {
            speaker: 'narrator',
            name: 'Boedo · Años 1920',
            role: 'Patrullas de la Liga Patriótica',
            text: 'Hombres de bombín y brazalete celeste y blanco rondan la imprenta. Arroja volantes con Q sobre el empedrado para desviar su atención sin delatar tu paso.',
          },
        ],
      },
    ],
    dilemmas: [
      {
        id: 'dil4_imprenta',
        triggerX: 2560,
        actLabel: 'Acto Extra · Década de 1920 · Av. de Mayo',
        title: 'Asalto de la Liga a la imprenta',
        context:
          'Llega un enlace avisando que una brigada patronal intenta destrozar la imprenta de Boedo mientras otro piquete patrulla los alrededores del local comunista.',
        choices: [
          {
            id: 'resguardar_listas',
            label: 'Resguardar las listas de firmas hacia el centro',
            summary:
              'Aseguras los pliegos con miles de firmas y repartes nuevos fajos de volantes para burlar el cerco policial rumbo al mitin en Plaza de Mayo.',
            consequenceHint: '+4 volantes · Estamina plena · Brigadas en alerta',
          },
          {
            id: 'frenar_brigada',
            label: 'Organizar piquetes para demorar a la Liga Patriótica',
            summary:
              'Desvías el hostigamiento en la calle principal y logras aturdir a las patrullas cercanas al local obrero.',
            consequenceHint: 'Brigadas cercanas aturdidas · Paso ágil · +15% alerta',
          },
        ],
      },
    ],
    pamphlets: getPamphletsForAct(4),
  },
};
