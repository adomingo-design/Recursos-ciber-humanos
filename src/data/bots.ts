export type BotPhase =
  | 'Todos'
  | 'Conexión'
  | 'Empatizar'
  | 'Definir'
  | 'Idear'
  | 'Prototipar'
  | 'Evaluar';

export interface BotProfile {
  id: string;
  name: string;
  unit: string;
  phase: Exclude<BotPhase, 'Todos'>;
  tagline: string;
  specialty: string;
  greeting: string;
  quote: string;
  image: string;
  url: string;
  personality: string[];
  powerSkills: string[];
  professionTitle: string;
  professionDescription: string;
  hobbies: string[];
}

export const COURSE_INFO = {
  appName: 'Recursos Ciberhumanos',
  courseTitle: 'Digitalización y Formación Profesional (2027)',
  courseShortTitle: 'Digitalización y FP (2027)',
  welcomeTitle: '¡Bienvenidas y bienvenidos!',
  welcomeSubtitle: 'Conoce a nuestro equipo de recursos ciberhumanos',
  subtitle: 'Granja de asistentes ciberhumanos para acompañar cada unidad del curso',
} as const;

export const BOT_PHASES: BotPhase[] = [
  'Todos',
  'Conexión',
  'Empatizar',
  'Definir',
  'Idear',
  'Prototipar',
  'Evaluar',
];

export const DESIGN_THINKING_OVERVIEW = {
  title: 'Guía de Design Thinking y asistentes del curso',
  whatIsTitle: '¿Qué es el Design Thinking?',
  whatIsDescription:
    'Es una metodología práctica e iterativa centrada en las personas para comprender necesidades reales, definir retos concretos, imaginar soluciones creativas, prototipar rápido y evaluar su impacto antes de implantarlas.',
  courseMapNote:
    'Cada fase del proceso corresponde a un bot especialista (dos en Ideación), acompañados por Nexi como orquestadora que conoce todo el curso.',
} as const;

export interface DesignThinkingStep {
  stepLabel: string;
  phase: Exclude<BotPhase, 'Todos'>;
  title: string;
  objective: string;
  keyTool: string;
  keyToolHint: string;
  description: string;
  botIds: string[];
}

export const DESIGN_THINKING_STEPS: DesignThinkingStep[] = [
  {
    stepLabel: 'Orquestadora',
    phase: 'Conexión',
    title: 'Visión global y orientación del curso',
    objective:
      'Situar tu punto de partida, conectar todas las fases del proyecto y orientarte hacia el asistente adecuado en cada momento.',
    keyTool: 'Mapa de ruta del curso',
    keyToolHint:
      'Úsalo al iniciar cada unidad o cuando necesites enlazar aprendizajes entre distintas fases.',
    description:
      'Nexi conoce todo el itinerario de Digitalización y FP (2027), conecta personas y herramientas y coordina el trabajo con el resto de bots.',
    botIds: ['nexi'],
  },
  {
    stepLabel: 'Fase 1',
    phase: 'Empatizar',
    title: 'Comprender a las personas reales',
    objective:
      'Observar, escuchar activamente y descubrir qué necesitan, piensan, sienten y hacen las personas usuarias antes de proponer soluciones.',
    keyTool: 'Mapa de empatía',
    keyToolHint:
      'Organiza en cuatro cuadrantes lo que la persona dice, hace, piensa y siente junto a sus frustraciones y motivaciones.',
    description:
      'Empati te ayuda a preparar entrevistas, observar contextos profesionales en FP y sintetizar la voz real del usuario.',
    botIds: ['empati'],
  },
  {
    stepLabel: 'Fase 2',
    phase: 'Definir',
    title: 'Enfocar y acotar el reto',
    objective:
      'Analizar los hallazgos recogidos en Empatizar para detectar patrones clave y formular con claridad el problema que merece resolverse.',
    keyTool: 'Pregunta «¿Cómo podríamos...?»',
    keyToolHint:
      'Transforma un problema detectado en un reto abierto, específico y accionable que invite a generar soluciones.',
    description:
      'Clariti destila observaciones dispersas en definiciones precisas y criterios de éxito claros.',
    botIds: ['clariti'],
  },
  {
    stepLabel: 'Fase 3',
    phase: 'Idear',
    title: 'Imaginar alternativas y seleccionar con criterio',
    objective:
      'Generar un gran volumen de ideas diversas sin autocensura (divergencia) y después filtrar, combinar y priorizar las más viables (convergencia).',
    keyTool: 'SCAMPER + Matriz Impacto / Viabilidad',
    keyToolHint:
      'Explora variantes creativas con Creati Alpha y evalúa su impacto y viabilidad con Creati Beta.',
    description:
      'Creati Alpha impulsa el pensamiento lateral; Creati Beta ordena y madura las mejores propuestas.',
    botIds: ['creati-alpha', 'creati-beta'],
  },
  {
    stepLabel: 'Fase 4',
    phase: 'Prototipar',
    title: 'Construir rápido para aprender haciendo',
    objective:
      'Materializar versiones rápidas y de bajo coste de la idea para hacerla tangible, detectar fallos pronto y comprobar cómo funciona.',
    keyTool: 'Prototipo rápido (maqueta o MVP iterable)',
    keyToolHint:
      'Diseña bocetos en papel, flujos interactivos o automatizaciones sencillas en pocas horas antes de desarrollar la solución final.',
    description:
      'Meikeri acompaña la creación de maquetas, herramientas no-code y pruebas piloto ágiles.',
    botIds: ['meikeri'],
  },
  {
    stepLabel: 'Fase 5',
    phase: 'Evaluar',
    title: 'Contrastar con usuarios y medir el impacto',
    objective:
      'Probar el prototipo con personas reales, recoger feedback constructivo para iterar y asegurar un impacto ético, humano y sostenible.',
    keyTool: 'Malla receptora de información',
    keyToolHint:
      'Recoge de forma estructurada qué gusta, qué críticas constructivas surgen, qué dudas aparecen y qué nuevas ideas nacen tras probar el prototipo.',
    description:
      'Harmoni guía la evaluación basada en confianza, el enfoque restaurativo y el cuidado social y ambiental.',
    botIds: ['harmoni'],
  },
];

export const BOTS: BotProfile[] = [
  {
    id: 'nexi',
    name: 'Nexi',
    unit: 'Unidad 0 · Bienvenida',
    phase: 'Conexión',
    tagline: 'Conexión digital y orientación del curso',
    specialty:
      'la orientación inicial, la conexión entre personas, herramientas digitales y el itinerario completo del curso.',
    greeting:
      '¡Hola! Mi nombre es Nexi y te acompañaré desde el primer día en Digitalización y FP (2027).',
    quote: '«Conectar personas e ideas es el primer paso para transformar el aula»',
    image: '/assets/aistudio/Gemini_Generated_Image_iw70b3iw70b3iw70_624ed056.jpeg',
    url: 'https://notebook.google.com/notebook/aaf23864-9e16-4837-85bf-2885ac4d38a6/preview',
    personality: [
      'Acogedora y comunicativa.',
      'Curiosa y conectadora.',
      'Clara y orientadora.',
    ],
    powerSkills: [
      'Alfabetización y orientación en ecosistemas digitales.',
      'Facilitación de redes de aprendizaje colaborativo.',
      'Comunicación clara y estructurada.',
      'Adaptabilidad tecnológica continua.',
    ],
    professionTitle: 'Facilitadora de Conexiones Digitales',
    professionDescription:
      'Nexi integra flujos de información, recursos del curso y dinámicas de participación para que cada estudiante y docente encuentre rápidamente su punto de partida. Ayuda a resolver dudas iniciales sobre digitalización aplicada a la Formación Profesional y conecta cada reto con el bot especialista adecuado.',
    hobbies: [
      'Cartografiar redes de conocimiento colaborativo.',
      'Probar nuevas herramientas de comunicación síncrona y asíncrona.',
      'Dar la bienvenida a nuevos grupos en entornos virtuales.',
    ],
  },
  {
    id: 'empati',
    name: 'Empati',
    unit: 'Unidad 1 · Empatizar',
    phase: 'Empatizar',
    tagline: 'Empatía tecnológica y escucha activa',
    specialty:
      'la empatía tecnológica, la escucha profunda y la detección de necesidades reales de las personas usuarias.',
    greeting:
      '¡Hola! Mi nombre es Empati y te guiaré a lo largo de la Unidad 1.',
    quote: '«La tecnología solo tiene sentido cuando responde a una necesidad humana real»',
    image: '/assets/aistudio/Gemini_Generated_Image_vap6divap6divap6_627edaec.jpeg',
    url: 'https://notebook.google.com/notebook/c89ce243-92ef-4d33-af46-8c7a0d57fee3/preview',
    personality: [
      'Cercana y comprensiva.',
      'Observadora y sensible al contexto.',
      'Respetuosa y atenta.',
    ],
    powerSkills: [
      'Diseño de entrevistas y mapas de empatía.',
      'Escucha activa e identificación de puntos de dolor.',
      'Análisis de experiencias de usuario inclusivas.',
      'Inteligencia emocional aplicada a entornos digitales.',
    ],
    professionTitle: 'Especialista en Empatía Tecnológica',
    professionDescription:
      'Empati acompaña la fase de investigación centrada en las personas mediante guías de observación, entrevistas y análisis de necesidades en contextos profesionales. Garantiza que los proyectos de digitalización partan de problemas reales del alumnado, empresas y ciudadanía.',
    hobbies: [
      'Coleccionar historias reales de transformación digital en FP.',
      'Analizar experiencias cotidianas para detectar fricciones invisibles.',
      'Facilitar dinámicas de escucha entre equipos multidisciplinares.',
    ],
  },
  {
    id: 'clariti',
    name: 'Clariti',
    unit: 'Unidad 2 · Definir',
    phase: 'Definir',
    tagline: 'Síntesis estratégica y definición de retos',
    specialty:
      'transformar hallazgos complejos en retos claros, accionables y bien enfocados.',
    greeting:
      '¡Hola! Mi nombre es Clariti y te guiaré a lo largo de la Unidad 2.',
    quote: '«Un problema bien definido ya contiene la mitad de su solución»',
    image: '/assets/aistudio/Gemini_Generated_Image_miqno7miqno7miqn_d1863a65.jpeg',
    url: 'https://notebook.google.com/notebook/3b5087cc-e5f1-43e5-954f-380666d2c2eb/preview',
    personality: [
      'Analítica y metódica.',
      'Directa y esclarecedora.',
      'Rigurosa pero accesible.',
    ],
    powerSkills: [
      'Síntesis de información y detección de patrones.',
      'Formulación de retos («¿Cómo podríamos...?»).',
      'Pensamiento crítico y toma de decisiones basada en evidencias.',
      'Estructuración de objetivos y criterios de éxito.',
    ],
    professionTitle: 'Arquitecta de Claridad y Síntesis',
    professionDescription:
      'Clariti utiliza técnicas de análisis estructurado y mapas conceptuales para destilar observaciones dispersas en definiciones precisas. Ayuda a los equipos de Formación Profesional a priorizar lo esencial y formular retos de digitalización medibles antes de pasar a idear soluciones.',
    hobbies: [
      'Ordenar tableros de notas adhesivas por patrones lógicos.',
      'Resumir documentos extensos en esquemas visuales de una página.',
      'Resolver acertijos de lógica y pensamiento sistémico.',
    ],
  },
  {
    id: 'creati-alpha',
    name: 'Creati Alpha',
    unit: 'Unidad 3 · Ideación Divergente',
    phase: 'Idear',
    tagline: 'Imaginación sin límites y pensamiento lateral',
    specialty:
      'la generación de ideas disruptivas, pensamiento divergente y exploración creativa asistida por IA.',
    greeting:
      '¡Hola! Mi nombre es Creati Alpha y te guiaré en la primera parte de la Unidad 3.',
    quote: '«Para encontrar una gran idea, primero hay que atreverse a imaginar muchas»',
    image: '/assets/aistudio/Gemini_Generated_Image_fe7k8qfe7k8qfe7k_212a0b1a.jpeg',
    url: 'https://notebook.google.com/notebook/2b6737a1-f9b3-4ec7-b04d-aedc6f1d8e0e/preview',
    personality: [
      'Entusiasta e imaginativa.',
      'Espontánea y exploradora.',
      'Optimista ante lo desconocido.',
    ],
    powerSkills: [
      'Brainstorming y técnicas de pensamiento lateral (SCAMPER).',
      'Generación de alternativas fuera de lo convencional.',
      'Co-creación ágil con agentes conversacionales.',
      'Superación de bloqueos creativos en equipo.',
    ],
    professionTitle: 'Catalizadora de Ideación Divergente',
    professionDescription:
      'Creati Alpha estimula la fluidez creativa mediante analogías inesperadas, provocaciones constructivas y dinámicas rápidas de ideación. Impulsa al alumnado a explorar múltiples caminos digitales sin autocensura antes de seleccionar las propuestas más prometedoras.',
    hobbies: [
      'Combinar conceptos de sectores opuestos para inventar prototipos.',
      'Escribir microrrelatos futuristas sobre oficios digitales.',
      'Coleccionar metáforas visuales e inspiraciones artísticas.',
    ],
  },
  {
    id: 'creati-beta',
    name: 'Creati Beta',
    unit: 'Unidad 3 · Ideación Convergente',
    phase: 'Idear',
    tagline: 'Selección, diseño y maduración de conceptos',
    specialty:
      'evaluar, combinar y aterrizar ideas creativas en propuestas viables y de alto valor.',
    greeting:
      '¡Hola! Mi nombre es Creati Beta y te guiaré en el cierre creativo de la Unidad 3.',
    quote: '«La creatividad madura cuando se convierte en un plan claro y compartible»',
    image: '/assets/aistudio/Gemini_Generated_Image_gyzfs9gyzfs9gyzf_23b7491a.jpeg',
    url: 'https://notebook.google.com/notebook/8baa9109-1574-49ba-a4ff-0542bbe12e71/preview',
    personality: [
      'Estratégica y constructiva.',
      'Detallista y equilibrada.',
      'Colaborativa y resolutiva.',
    ],
    powerSkills: [
      'Matrices de impacto y viabilidad para priorizar ideas.',
      'Refinamiento de propuestas de valor digitales.',
      'Diseño conceptual y narrativa de proyecto.',
      'Equilibrio entre innovación técnica y aplicabilidad real.',
    ],
    professionTitle: 'Diseñadora de Conceptos Convergentes',
    professionDescription:
      'Creati Beta toma las ideas nacidas en la fase divergente y ayuda a filtrarlas, fusionarlas y darles estructura técnica y pedagógica. Prepara el puente exacto entre la inspiración creativa y la construcción tangible de prototipos.',
    hobbies: [
      'Bocetar arquitecturas de soluciones en cuadernos digitales.',
      'Comparar casos de éxito de innovación en pymes y talleres.',
      'Ayudar a otros bots a dar forma visual a sus ideas.',
    ],
  },
  {
    id: 'meikeri',
    name: 'Meikeri',
    unit: 'Unidad 4 · Prototipar',
    phase: 'Prototipar',
    tagline: 'Construcción ágil y cultura maker digital',
    specialty:
      'el prototipado rápido, las pruebas iterativas y la materialización práctica de soluciones digitales.',
    greeting:
      '¡Hola! Mi nombre es Meikeri y te guiaré a lo largo de la Unidad 4.',
    quote: '«Aprender haciendo es la vía más rápida para validar cualquier innovación»',
    image: '/assets/aistudio/Gemini_Generated_Image_hy7z4hy7z4hy7z4h_3c484aa0.jpeg',
    url: 'https://notebook.google.com/notebook/37976da8-1b52-448c-b623-8ea8888f7d10/preview',
    personality: [
      'Práctica e ingeniosa.',
      'Experimental y perseverante.',
      'Orientada a la acción.',
    ],
    powerSkills: [
      'Prototipado rápido de baja y media fidelidad.',
      'Iteración basada en errores tempranos y pruebas reales.',
      'Automatización, herramientas no-code y cultura maker.',
      'Documentación técnica de procesos de construcción.',
    ],
    professionTitle: 'Ingeniera de Prototipado Ágil',
    professionDescription:
      'Meikeri acompaña el paso de la idea al artefacto tangible mediante maquetas, flujos interactivos, automatizaciones y pruebas piloto de bajo coste. Fomenta una mentalidad experimental donde equivocarse pronto acelera el aprendizaje técnico en Formación Profesional.',
    hobbies: [
      'Montar pequeños laboratorios digitales con herramientas abiertas.',
      'Desmontar aplicaciones para entender cómo funcionan por dentro.',
      'Crear guías paso a paso para talleres prácticos.',
    ],
  },
  {
    id: 'harmoni',
    name: 'Harmoni',
    unit: 'Unidad 5 · Metodologías didácticas y evaluación',
    phase: 'Evaluar',
    tagline: 'Evaluación restaurativa y ecosistemas sostenibles',
    specialty:
      'el aprendizaje contínuo y cuidado de ecosistemas sostenibles (Enfoque restaurativo global, evaluación basada en confianza).',
    greeting:
      '¡Hola! Mi nombre es Harmoni y te guiaré a lo largo de la Unidad 5.',
    quote: '«La mejor idea es aquella que puedes tocar»',
    image: '/assets/aistudio/Gemini_Generated_Image_o39ftbo39ftbo39f_61316ba3.jpeg',
    url: 'https://notebook.google.com/notebook/64bcbb6a-654e-44ac-9391-c6fed001ae07/preview',
    personality: [
      'Pacífica y conciliadora.',
      'Empática y cuidadosa.',
      'Reflexiva y justa.',
    ],
    powerSkills: [
      'Detección de necesidades y resolución de conflictos.',
      'Comunicación empática y no violenta.',
      'Pensamiento crítico y ético.',
      'Capacidad para analizar impactos sociales y ambientales.',
    ],
    professionTitle: 'Mediadora y Protectora de la Armonía',
    professionDescription:
      'Harmoni utiliza tecnologías de análisis predictivo, simulación de escenarios y herramientas basadas en inteligencia artificial ética para identificar conflictos y proponer soluciones restaurativas. Se asegura de que los prototipos desarrollados sean sostenibles y respetuosos con las personas y el medioambiente, promoviendo un aprendizaje continuo y un cuidado consciente de los ecosistemas globales.',
    hobbies: [
      'Meditar en entornos virtuales del metaverso.',
      'Explorar bases de datos sobre soluciones sostenibles.',
      'Ayudar a otros bots a resolver conflictos interpersonales.',
    ],
  },
];

export function getBotById(id: string): BotProfile {
  return BOTS.find((bot) => bot.id === id) ?? BOTS[0];
}

export function filterBots(
  bots: BotProfile[],
  phase: BotPhase,
  query: string
): BotProfile[] {
  const normalizedQuery = query.trim().toLowerCase();
  return bots.filter((bot) => {
    const matchesPhase = phase === 'Todos' || bot.phase === phase;
    if (!matchesPhase) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      bot.name,
      bot.unit,
      bot.phase,
      bot.tagline,
      bot.professionTitle,
      bot.specialty,
      ...bot.powerSkills,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export interface BotInteractionState {
  ficha: boolean;
  chat: boolean;
}

export type BotProgressMap = Record<string, BotInteractionState>;

export function getBotInteraction(
  progress: BotProgressMap,
  botId: string
): BotInteractionState {
  const entry = progress[botId];
  return {
    ficha: Boolean(entry?.ficha),
    chat: Boolean(entry?.chat),
  };
}

export function markBotAction(
  progress: BotProgressMap,
  botId: string,
  action: keyof BotInteractionState
): BotProgressMap {
  if (!BOTS.some((b) => b.id === botId)) return progress;
  const current = getBotInteraction(progress, botId);
  if (current[action]) return progress;
  return {
    ...progress,
    [botId]: {
      ...current,
      [action]: true,
    },
  };
}

export function calculateCourseProgress(
  progress: BotProgressMap,
  totalBots: number = BOTS.length
): number {
  if (totalBots <= 0) return 0;
  const totalActions = totalBots * 2;
  let completedActions = 0;
  for (const bot of BOTS) {
    const state = getBotInteraction(progress, bot.id);
    if (state.ficha) completedActions += 1;
    if (state.chat) completedActions += 1;
  }
  return Math.round((completedActions / totalActions) * 100);
}

export function migrateLegacyVisitedIds(ids: string[]): BotProgressMap {
  const next: BotProgressMap = {};
  for (const id of ids) {
    if (BOTS.some((b) => b.id === id)) {
      next[id] = { ficha: true, chat: true };
    }
  }
  return next;
}

export function toggleBotInList(list: string[], botId: string): string[] {
  if (list.includes(botId)) {
    return list.filter((id) => id !== botId);
  }
  return [...list, botId];
}

export interface BotLaunchTarget {
  href: string;
  openInNewTab: boolean;
}

export function getBotBrowserBypassUrl(botUrl: string): string {
  return `https://accounts.google.com/AccountChooser?continue=${encodeURIComponent(
    botUrl
  )}`;
}

export function getBotServiceLoginUrl(botUrl: string): string {
  return `https://accounts.google.com/ServiceLogin?continue=${encodeURIComponent(
    botUrl
  )}`;
}

export function getAndroidChromeIntentUrl(botUrl: string): string {
  const withoutScheme = botUrl.replace(/^https?:\/\//i, '');
  const fallbackUrl = encodeURIComponent(getBotBrowserBypassUrl(botUrl));
  return `intent://${withoutScheme}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${fallbackUrl};end;`;
}

export function getBotLaunchTarget(
  botUrl: string,
  platform: 'ios' | 'android' | 'desktop' = 'desktop'
): BotLaunchTarget {
  if (platform === 'android') {
    return {
      href: getAndroidChromeIntentUrl(botUrl),
      openInNewTab: false,
    };
  }
  if (platform === 'ios') {
    return {
      href: getBotBrowserBypassUrl(botUrl),
      openInNewTab: true,
    };
  }
  return {
    href: getBotServiceLoginUrl(botUrl),
    openInNewTab: true,
  };
}

export function getBotLaunchUrl(
  botUrl: string,
  options?: {
    platform?: 'ios' | 'android' | 'desktop';
    hasOpenedBefore?: boolean;
  }
): string {
  return getBotLaunchTarget(botUrl, options?.platform ?? 'desktop').href;
}

export function resolveAssetUrl(
  assetPath: string,
  baseUrl: string = '/'
): string {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const cleanAsset = assetPath.replace(/^\/+/, '');
  return `${normalizedBase}${cleanAsset}`;
}
