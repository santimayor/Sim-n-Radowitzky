import { ActId, PamphletDef } from './types';

export const HISTORICAL_PAMPHLETS: PamphletDef[] = [
  // ==================== ACTO I: LA SEMANA ROJA (1909) ====================
  {
    id: 'pamphlet_1_1',
    actId: 1,
    x: 705,
    y: 445,
    publication: 'F.O.R.A. · V Congreso',
    quoteSource: 'Cita textual · Resolución del V Congreso de la F.O.R.A. (agosto de 1905)',
    dateLabel: 'Agosto de 1905',
    title: 'La F.O.R.A. y las Sociedades de Resistencia',
    excerpt:
      '«El V Congreso de la F.O.R.A. [...] declara: que aprueba y recomienda a todos los adherentes la propaganda e ilustración más amplia en el sentido de inculcar a los obreros los principios económicos filosóficos del comunismo anárquico.»',
    historicalNote:
      'En 1901 nació la Federación Obrera Argentina (FOA), que en 1904 adoptó el nombre de Federación Obrera Regional Argentina (FORA). En su V Congreso de agosto de 1905 aprobó adherir al comunismo anárquico. Organizó a estibadores portuarios, panaderos, cocheros, carpinteros y tipógrafos en Sociedades de Resistencia sin burocracia paga, impulsando boicots y huelgas generales en Buenos Aires, Rosario y Córdoba.',
    locationHint: 'Acto I · Balcón sobre Plaza Lorea',
  },
  {
    id: 'pamphlet_1_2',
    actId: 1,
    x: 2495,
    y: 345,
    publication: 'La Voz de la Mujer · Prensa Anarcofeminista',
    quoteSource: 'Cita textual · Editorial de «La Voz de la Mujer» (1896)',
    dateLabel: '1896 – 1907',
    title: 'La Huelga de las Escobas y el Feminismo Libertario',
    excerpt:
      '«Hastiadas de pedir y de suplicar, de ser el juguete, el objeto de placer de nuestros infames explotadores o viles esposos, hemos decidido levantar nuestra voz y exigir nuestra parte de placer en el banquete de la vida.»',
    historicalNote:
      'Entre 1896 y 1897, Virginia Bolten y otras militantes editaron «La Voz de la Mujer», primer periódico anarcofeminista de América Latina bajo el lema «Ni dios, ni patrón, ni marido». Años después, en septiembre de 1907, más de cien mil habitantes de los conventillos de San Telmo, La Boca y Barracas protagonizaron la Huelga de Inquilinos («la huelga de las escobas»): encabezadas por mujeres y niños, las familias rechazaron aumentos abusivos del 30% y enfrentaron los desalojos policiales.',
    locationHint: 'Acto I · Tejados sobre las barricadas',
  },
  {
    id: 'pamphlet_1_3',
    actId: 1,
    x: 4035,
    y: 325,
    publication: 'La Protesta · Semana Roja',
    quoteSource: 'Cita textual · Diario «La Protesta» (5 de mayo de 1909)',
    dateLabel: '1° al 8 de Mayo de 1909',
    title: 'La Masacre de Plaza Lorea y la Semana Roja',
    excerpt:
      '«...nuestra voz incita a la revancha. No inútilmente debe correr la sangre del pueblo...»',
    historicalNote:
      'El 1° de mayo de 1909, la columna obrera convocada por la FORA en Plaza Lorea fue ametrallada y acuchillada por orden del jefe de policía Ramón L. Falcón, dejando muertos y decenas de heridos. En respuesta, la FORA, la UGT y sindicatos autónomos declararon la huelga general durante una semana entera («La Semana Roja»). Más de 200.000 trabajadores paralizaron Buenos Aires y acompañaron los féretros hacia el cementerio de Chacarita.',
    locationHint: 'Acto I · Cornisa alta frente al cordón',
  },

  // ==================== ACTO II: CALLAO Y QUINTANA (1909) ====================
  {
    id: 'pamphlet_2_1',
    actId: 2,
    x: 1365,
    y: 415,
    publication: 'Ley de Residencia N.° 4.144 · Congreso Nacional',
    quoteSource: 'Texto legal · Ley N.° 4.144, Art. 2° (22 de noviembre de 1902)',
    dateLabel: '22 de Noviembre de 1902',
    title: 'La Ley de Residencia N.° 4144',
    excerpt:
      '«El Poder Ejecutivo podrá ordenar la salida de todo extranjero cuya conducta comprometa la seguridad nacional o perturbe el orden público.»',
    historicalNote:
      'Ante la primera gran huelga general de noviembre de 1902 —iniciada por estibadores, carreros del Mercado Central de Frutos y obreros portuarios—, el Congreso sancionó en una sola noche la Ley 4144 de Residencia, redactada por Miguel Cané. Permitió al Poder Ejecutivo deportar sumariamente y sin juicio previo a militantes extranjeros, y sirvió para allanar locales obreros y declarar reiterados estados de sitio. Estuvo vigente hasta 1958 y se siguió aplicando hasta principios de la década de 1950.',
    locationHint: 'Acto II · Tejado de Avenida Callao',
  },
  {
    id: 'pamphlet_2_2',
    actId: 2,
    x: 3295,
    y: 345,
    publication: 'Ley de Defensa Social N.° 7.029 · Centenario',
    quoteSource: 'Texto legal · Ley N.° 7.029, Art. 7° (28 de junio de 1910)',
    dateLabel: 'Mayo – Junio de 1910',
    title: 'El Centenario y la Ley de Defensa Social',
    excerpt:
      '«Queda prohibida toda asociación o reunión de personas que tenga por objeto la propagación de las doctrinas anarquistas [...] y la autoridad local procederá a la disolución de las que se hubiesen formado e impedirá sus reuniones.»',
    historicalNote:
      'En mayo de 1910, mientras el gobierno celebraba el Centenario de la Revolución de Mayo, una nueva huelga general fue reprimida con estado de sitio y bandas armadas que incendiaron las redacciones de «La Protesta» y «La Vanguardia» junto a escuelas racionalistas y centros obreros. En junio se sancionó la Ley de Defensa Social (N.° 7029), que prohibió la propaganda anarquista e instauró penas severas contra organizadores sindicales.',
    locationHint: 'Acto II · Mansardas altas de Recoleta',
  },
  {
    id: 'clipping_2_plaza_lorea',
    actId: 2,
    x: 2805,
    y: 195,
    isInteractiveClipping: true,
    publication: 'Sumario judicial · Plaza Lorea y Atentado',
    dateLabel: '1° de Mayo – 14 de Noviembre de 1909',
    title: 'Los Caídos de Plaza Lorea y el Móvil del Atentado',
    historicalNote:
      'Tras presenciar la masacre del 1° de mayo de 1909 y comprobar la absoluta impunidad judicial y política que amparó al jefe de policía Ramón L. Falcón, Simón Radowitzky —con apenas 18 años— resolvió ejecutar el atentado del 14 de noviembre en Callao y Quintana. En su declaración indagatoria asumió toda la responsabilidad en solitario y sostuvo que actuó para vengar a los obreros asesinados en Plaza Lorea.',
    locationHint: 'Acto II · Mansardas altas de Recoleta (junto al artefacto)',
  },
  {
    id: 'pamphlet_2_3',
    actId: 2,
    x: 5765,
    y: 335,
    publication: 'La Protesta Humana · Prensa Obrera',
    dateLabel: '1897 – 1909',
    title: 'Prensa Obrera y Sociedades de Oficios',
    historicalNote:
      'Desde la estadía de Errico Malatesta y Ettore Mattei en Buenos Aires (1885–1889), la organización por oficios y las bibliotecas populares forjaron una cultura obrera autónoma. «La Protesta» (fundada en 1897 como «La Protesta Humana») llegó a publicarse a diario con tiradas de miles de ejemplares, sostenida por colectas de obreros gráficos, panaderos y zapateros incluso durante la clandestinidad y los asaltos policiales a sus imprentas.',
    locationHint: 'Acto II · Tejados de fuga en Recoleta',
  },

  // ==================== ACTO III: USHUAIA (1918) ====================
  {
    id: 'pamphlet_3_1',
    actId: 3,
    x: 695,
    y: 420,
    publication: 'Grito de Alcorta · Movimiento Agrario y F.O.M.',
    quoteSource: 'Cita textual · Proclama de la Comisión de Huelga de Alcorta (junio de 1912)',
    dateLabel: '1912 – 1917',
    title: 'Huelgas Ferroviarias, del Campo y de los Puertos',
    excerpt:
      '«No hemos podido pagar nuestras deudas y el comercio, salvo algunas honrosas excepciones, nos niega la libreta. Seguimos ilusionados con una buena cosecha, y ella ha llegado, pero continuamos en la miseria.»',
    historicalNote:
      'El Grito de Alcorta (1912) sacudió el campo santafesino y pampeano contra los contratos abusivos de arrendamiento, mientras las huelgas ferroviarias de 1912 y 1917 («La Fraternidad» y la FOF) y los conflictos de la Federación Obrera Marítima (FOM, encabezada por Francisco García) demostraron el poder estratégico del transporte y los puertos patagónicos en vísperas de 1918.',
    locationHint: 'Acto III · Cornisa sobre los talleres',
  },
  {
    id: 'pamphlet_3_2',
    actId: 3,
    x: 2665,
    y: 440,
    publication: 'Simón Radowitzky · Penal de Ushuaia',
    quoteSource: 'Cita textual · Carta de Simón Radowitzky a la F.O.R.A. (25 de octubre de 1927)',
    dateLabel: '1911 – 1927',
    title: 'El Presidio del Fin del Mundo y la Solidaridad',
    excerpt:
      '«Sin esperanza, pero resignado, enfermo y debilitado, pero con valor, esperaba tranquilamente en mi larga y silenciosa reclusión entre cuatro paredes, sin ver la luz del día, sin poder hablar a nadie, esperaba tranquilamente y con firmeza la muerte...»',
    historicalNote:
      'Simón Radowitzky —salvado de la pena de muerte por ser menor de edad— fue confinado en el Presidio de Ushuaia desde 1911 como el recluso 155, soportando aislamiento, trabajo forzado en el Monte Susana y tormentos denunciados en Buenos Aires. En noviembre de 1918, militantes como Apolinario Barrera, Salvadora Medina Onrubia y trabajadores marítimos organizaron una audaz fuga por el Canal Beagle, antes de su recaptura días después en Chile.',
    locationHint: 'Acto III · Cornisa del patio central',
  },
  {
    id: 'pamphlet_3_3',
    actId: 3,
    x: 5365,
    y: 405,
    publication: 'La Protesta · Semana Trágica',
    quoteSource: 'Cita textual · Diario «La Protesta» (enero de 1919)',
    dateLabel: 'Diciembre 1918 – Enero 1919',
    title: 'Vísperas de la Semana Trágica de 1919',
    excerpt:
      '«El crimen de las fuerzas policiales, embriagadas por el gobierno y Vasena, clama una explosión revolucionaria.»',
    historicalNote:
      'A fines de 1918, mientras crecía la agitación por la libertad de Radowitzky y los presos sociales, estalló la huelga en los talleres metalúrgicos Pedro Vasena e Hijos en reclamo de la jornada de 8 horas y descanso dominical. En enero de 1919, la represión policial y parapolicial desencadenó la Semana Trágica: una insurrección obrera y huelga general que paralizó Buenos Aires y dejó cientos de trabajadores asesinados.',
    locationHint: 'Acto III · Acantilados antes del muelle',
  },

  // ==================== ACTO EXTRA: CAMPAÑA POR LA LIBERACIÓN (1920–1930) ====================
  {
    id: 'pamphlet_4_1',
    actId: 4,
    x: 910,
    y: 375,
    publication: 'Campaña Pro-Indulto · Comités y Prensa',
    dateLabel: '1920 – 14 de Abril de 1930',
    title: 'Salvadora Medina Onrubia y la Campaña por la Libertad',
    historicalNote:
      'Tras la fuga fallida de 1918, la escritora y militante anarquista Salvadora Medina Onrubia encabezó comités pro-presos, actos callejeros y gestiones directas ante Hipólito Yrigoyen. Al clamor libertario de la FORA, «La Protesta» y «La Antorcha» se sumaron organizaciones con métodos distintos —como el Partido Socialista desde «La Vanguardia» y el Partido Comunista, fundado en 1918, a través del Socorro Rojo— que, aun rechazando el atentado individual, denunciaron veinte años de tormento y reclamaron el indulto, finalmente firmado el 14 de abril de 1930.',
    locationHint: 'Acto extra · Cornisa sobre Boedo',
  },
  {
    id: 'pamphlet_4_2',
    actId: 4,
    x: 3685,
    y: 345,
    publication: 'Liga Patriótica Argentina · Estatutos',
    quoteSource: 'Documento original · Estatutos de la Liga Patriótica Argentina (abril de 1919)',
    dateLabel: '1919 – 1930',
    title: 'La Liga Patriótica Argentina y las Brigadas Patronales',
    excerpt:
      '«Los miembros de la Liga se comprometen, bajo su fe y honor de argentinos, a cooperar por todos los medios a su alcance, e impedir: [...] 2° Las conferencias públicas y en locales cerrados no permitidos sobre temas anarquistas y maximalistas que entrañen un peligro para nuestra nacionalidad.»',
    historicalNote:
      'Surgida durante la Semana Trágica de enero de 1919 y presidida por Manuel Carlés, la Liga Patriótica Argentina reunió a jóvenes de elite, militares retirados y rompehuelgas financiados por sectores patronales. Sus brigadas armadas hostigaron mítines, destrozaron imprentas de periódicos y atacaron locales obreros durante toda la década de 1920, enfrentando la resistencia organizada de militantes socialistas, comunistas y anarquistas —denunciada tanto desde «La Vanguardia» como desde «La Protesta» y el Socorro Rojo.',
    locationHint: 'Acto extra · Tejados frente a las recovas',
  },
];

export function getPamphletsForAct(actId: ActId): PamphletDef[] {
  return HISTORICAL_PAMPHLETS.filter((p) => p.actId === actId);
}

export interface EpilogueSection {
  period: string;
  text: string;
}

export const HISTORICAL_EPILOGUE: {
  subtitle: string;
  title: string;
  intro: string;
  sections: EpilogueSection[];
} = {
  subtitle: 'Epílogo histórico · Noviembre de 1918 – 1956',
  title: 'Del Canal Beagle a la memoria obrera',
  intro:
    'Tras burlar los reflectores y la ventisca de Ushuaia junto a Apolinario Barrera, el bote se abre paso entre las aguas heladas del Canal Beagle. En la historia real, su fuga se volvió un símbolo imborrable de solidaridad libertaria frente al encierro del fin del mundo.',
  sections: [
    {
      period: '7 de noviembre de 1918 · 5 días libre',
      text: 'Simón y Apolinario cruzaron el Beagle por aguas australes, pero tras cinco días de fuga fueron interceptados en la costa chilena cerca de Punta Arenas; luego permaneció detenido más de dos semanas en Chile hasta ser devuelto al penal de Ushuaia bajo estricto aislamiento.',
    },
    {
      period: '14 de abril de 1930 · El indulto',
      text: 'Una vasta campaña popular, obrera y estudiantil bajo la consigna «¡Libertad a Radowitzky!» obligó al presidente Hipólito Yrigoyen a firmar el indulto tras más de veinte años de presidio.',
    },
    {
      period: '1931–1956 · Uruguay, España y México',
      text: 'Expulsado al Uruguay, sobrevivió a las cárceles de la dictadura de Terra, combatió junto a las columnas libertarias durante la Revolución Española (1936–1939) y falleció en Ciudad de México el 29 de febrero de 1956.',
    },
  ],
};
