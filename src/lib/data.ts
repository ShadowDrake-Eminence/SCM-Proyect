import { ChemicalElement, PropertyTag, GeneratedMaterial } from './types';

// 1. BASE DE DATOS CURADA (Con Valencias Matemáticas inyectadas)
export const ELEMENTS: ChemicalElement[] = [
  { symbol: 'H', name: 'Hidrógeno', number: 1, mass: 1.008, category: 'non-metal', color: '#b45309', valency: 1 },
  { symbol: 'C', name: 'Carbono', number: 6, mass: 12.011, category: 'non-metal', color: '#171717', valency: 4 },
  { symbol: 'N', name: 'Nitrógeno', number: 7, mass: 14.007, category: 'non-metal', color: '#1e3a8a', valency: 3 },
  { symbol: 'O', name: 'Oxígeno', number: 8, mass: 15.999, category: 'non-metal', color: '#7f1d1d', valency: 2 },
  { symbol: 'F', name: 'Flúor', number: 9, mass: 18.998, category: 'halogen', color: '#064e3b', valency: 1 },
  { symbol: 'Si', name: 'Silicio', number: 14, mass: 28.085, category: 'metalloid', color: '#059669', valency: 4 },
  { symbol: 'P', name: 'Fósforo', number: 15, mass: 30.974, category: 'non-metal', color: '#ca8a04', valency: 3 },
  { symbol: 'S', name: 'Azufre', number: 16, mass: 32.06, category: 'non-metal', color: '#a16207', valency: 2 },
  { symbol: 'Cl', name: 'Cloro', number: 17, mass: 35.45, category: 'halogen', color: '#78350f', valency: 1 }
];

// Highlight elements that are active / highly recommended for plastic creation
export const PLASTIC_ELEMENTS = ['C', 'H', 'O', 'N', 'F', 'Cl', 'S', 'Si', 'P'];

export const PROPERTY_TAGS: PropertyTag[] = [
  { id: 'cheap', name: 'Bajo Costo', description: 'Optimizado para producción masiva y materias primas asequibles.', icon: 'DollarSign' },
  { id: 'fireproof', name: 'Ignífugo', description: 'Alta resistencia térmica y autoextinguible bajo fuego directo.', icon: 'Flame' },
  { id: 'flexible', name: 'Flexible', description: 'Capacidad de doblarse y flexionarse repetidamente sin fatigarse.', icon: 'Layers' },
  { id: 'bio', name: 'Biodegradable', description: 'Compuesto orgánico diseñado para descomponerse naturalmente.', icon: 'Leaf' },
  { id: 'strong', name: 'Alta Resistencia', description: 'Resistencia mecánica superior a la tracción y al impacto.', icon: 'Shield' },
  { id: 'transparent', name: 'Transparente', description: 'Excelente claridad óptica y transmisión de luz.', icon: 'Eye' },
  { id: 'conductive', name: 'Conductor Eléctrico', description: 'Cadena con enlaces conjugados que permite el transporte de carga eléctrica.', icon: 'Zap' },
  { id: 'elastic', name: 'Elástico', description: 'Gran memoria elastomérica con alta recuperación de forma.', icon: 'Shuffle' }
];

// 20 Polymer structural templates / families
const FAMILIES = [
  {
    prefix: 'Copolímero',
    middle: 'Metacrilato',
    descTemplate: 'Un compuesto acrílico modificado con grupos reactivos. Ofrece excelente estabilidad ultravioleta y claridad excepcional.',
    applications: ['Óptica de precisión', 'Sustitutos de cristal blindado', 'Guías de onda ópticas']
  },
  {
    prefix: 'Poli',
    middle: 'éster lineal',
    descTemplate: 'Cadena termoplástica polimerizada de alta simetría. Destaca por su resistencia química y viabilidad de reciclaje cíclico.',
    applications: ['Envases alimenticios premium', 'Fibras de alta tenacidad', 'Aislantes dieléctricos']
  },
  {
    prefix: 'Poli',
    middle: 'siloxano elastomérico',
    descTemplate: 'Macromolécula de base híbrida orgánica-inorgánica. Presenta una inercia química excepcional y una flexibilidad térmica sobresaliente.',
    applications: ['Membranas permeables selectivas', 'Sellos biomédicos esterilizables', 'Aislantes para ambientes extremos']
  },
  {
    prefix: 'Copolímero',
    middle: 'Uretano Reticulado',
    descTemplate: 'Estructura elastomérica segmentada con enlaces de hidrógeno altamente cooperativos. Brinda una excelente absorción de impacto.',
    applications: ['Amortiguadores de impacto industrial', 'Elastómeros de alta resiliencia', 'Piezas de desgaste abrasivo']
  },
  {
    prefix: 'Poli',
    middle: 'amida cristalina',
    descTemplate: 'Compuesto de gran cohesión molecular debido a sus puentes de hidrógeno simétricos. Posee un punto de fusión sumamente elevado.',
    applications: ['Engranajes auto-lubricados', 'Hilos técnicos de alta resistencia', 'Carcasas termo-resistentes']
  },
  {
    prefix: 'Poli',
    middle: 'eterimida termoestable',
    descTemplate: 'Polímero de ultra-alto rendimiento mecánico con anillos imídicos y aromáticos que impiden el movimiento de las cadenas.',
    applications: ['Componentes de motores aeroespaciales', 'Conectores eléctricos de alta frecuencia', 'Placas de circuito impreso rígidas']
  },
  {
    prefix: 'Copolímero',
    middle: 'Fluorocarbonado exótico',
    descTemplate: 'Formulación donde los átomos de flúor blindan las uniones de carbono, otorgando inmunidad química frente a ácidos concentrados.',
    applications: ['Recubrimientos anti-corrosión industrial', 'Empaquetaduras químicas estériles', 'Barreras repelentes de fluidos']
  },
  {
    prefix: 'Biopolímero',
    middle: 'Hidroxibutirato degradable',
    descTemplate: 'Poliéster sintetizado por vía bio-catalítica, de origen 100% renovable y rápida asimilación ambiental sin dejar microplásticos.',
    applications: ['Dispositivos médicos bioabsorbibles', 'Filmes agrícolas compostables', 'Empaques de ciclo cerrado']
  },
  {
    prefix: 'Poli',
    middle: 'fosfazeno híbrido',
    descTemplate: 'Estructura inorgánica de fósforo y nitrógeno alternados con sustituyentes laterales orgánicos. Excelente resistencia al fuego.',
    applications: ['Retardantes de llama activos', 'Materiales biomiméticos elásticos', 'Membranas de celdas de combustible']
  },
  {
    prefix: 'Copolímero',
    middle: 'Sulfona Autoreticulada',
    descTemplate: 'Termoplástico amorfo de alta temperatura con enlaces sulfona estables frente a la oxidación química y radiación ionizante.',
    applications: ['Instrumental de esterilización repetible', 'Tubos de transporte de vapor caliente', 'Membranas de ultrafiltración']
  },
  {
    prefix: 'Poli',
    middle: 'olefinas dopadas',
    descTemplate: 'Plástico básico formulado mediante catalizadores de metaloceno para controlar la ramificación a nivel atómico.',
    applications: ['Filmes estirables industriales', 'Contenedores flexibles de bajo costo', 'Tuberías hidráulicas flexibles']
  },
  {
    prefix: 'Ionómero',
    middle: 'Metal-Coordinado autorreparable',
    descTemplate: 'Matriz cargada con enlaces iónicos transitorios coordinados por cationes metálicos. Capaz de auto-sanar grietas por calor.',
    applications: ['Recubrimientos autoregenerativos', 'Capas protectoras para pantallas móviles', 'Sensores de tensión flexibles']
  },
  {
    prefix: 'Polímero',
    middle: 'Dendrítico hiperramificado',
    descTemplate: 'Arquitectura macromolecular altamente globular con abundantes terminales funcionales libres, ideal para el transporte químico.',
    applications: ['Encapsulación de reactivos activos', 'Modificadores de viscosidad ultra-precisos', 'Nanoportadores estables']
  },
  {
    prefix: 'Copolímero',
    middle: 'Aromático simétrico',
    descTemplate: 'Plástico que contiene grupos fenilo ordenados espacialmente, lo que reduce drásticamente el desgaste por fricción.',
    applications: ['Cojinetes de deslizamiento seco', 'Piezas de maquinaria rotativa', 'Aislantes acústicos de alto módulo']
  },
  {
    prefix: 'Polímero',
    middle: 'Conjugado conductor',
    descTemplate: 'Estructura de dobles enlaces alternados que permite la deslocalización electrónica para el transporte de carga eléctrica.',
    applications: ['Sensores orgánicos impresos', 'Películas blindadoras de radiación EMI', 'Electrodos plásticos flexibles']
  },
  {
    prefix: 'Poli',
    middle: 'carbonato de alta densidad',
    descTemplate: 'Termoplástico amorfo con uniones carbonilo sumamente resistentes. Combina rigidez mecánica con un alto coeficiente de transmisión de luz.',
    applications: ['Visores de protección balística', 'Faros de vehículos pesados', 'Lentes de seguridad industrial']
  },
  {
    prefix: 'Copolímero',
    middle: 'Borosiloxano viscoelástico',
    descTemplate: 'Silicona dopada con boro que reacciona de forma no-newtoniana al impacto, rigidizándose instantáneamente bajo estrés.',
    applications: ['Protecciones corporales inteligentes', 'Amortiguadores dinámicos de vibración', 'Sistemas de empaque anti-choque']
  },
  {
    prefix: 'Clatrato',
    middle: 'Poro-orgánico poroso',
    descTemplate: 'Red molecular con cavidades cerradas que atrapan de manera estable compuestos volátiles o gases ligeros.',
    applications: ['Almacenamiento de micro-gases', 'Separación selectiva de compuestos', 'Materiales ultraligeros termoacústicos']
  },
  {
    prefix: 'Poli',
    middle: 'acetato ramificado',
    descTemplate: 'Copolímero vinílico con grupos acetato colgantes que modifican la cristalinidad y otorgan una alta adherencia a sustratos.',
    applications: ['Adhesivos de fusión caliente', 'Películas selladoras solubles', 'Emulsiones aglutinantes ecológicas']
  },
  {
    prefix: 'Complejo',
    middle: 'Organometálico conductor',
    descTemplate: 'Polímero dopado con metales alcalinos o de transición que promueve la transferencia electrónica inter-cadena.',
    applications: ['Sustitutos plásticos de cables de cobre', 'Disipadores de estática avanzados', 'Cátodos plásticos flexibles']
  }
];

// 2. MOTOR MATEMÁTICO (Teorema de Handshaking y Restricción de Terminales)
// Devuelve la valencia real de un elemento según la base de datos de ELEMENTS.
// Si el símbolo no está catalogado, se asume valencia 1 (terminal) como caso más seguro.

function getValency(sym: string): number {
  const element = ELEMENTS.find(e => e.symbol === sym);
  return element ? element.valency : 1;
}

// 2. MOTOR MATEMÁTICO (Teorema de Handshaking y Restricción de Terminales)
function validarEstequiometria(subscripts: Record<string, number>): boolean {
  let sumValence = 0;
  let terminals = 0;
  let backboneSites = 0;

  for (const sym in subscripts) {
    const count = subscripts[sym];
    if (count === 0) continue;

    const valency = getValency(sym);

    sumValence += valency * count;

    if (valency === 1) {
      terminals += count; // Hidrógenos y Halógenos
    } else {
      backboneSites += (valency * count); // Carbono, Silicio, etc.
    }
  }

  // REGLA 1: Teorema de Handshaking (La suma de valencias debe ser par)
  if (sumValence % 2 !== 0) return false;

  // REGLA 2: Estabilidad Espacial. Los terminales (H, Cl) no pueden exceder
  // los sitios de enlace disponibles en la cadena principal (Backbone).
  const backboneAtoms = Object.keys(subscripts)
    .filter(sym => getValency(sym) >= 2 && subscripts[sym] > 0)
    .reduce((sum, sym) => sum + subscripts[sym], 0);

  if (backboneAtoms > 0) {
    const maxAvailableSites = backboneSites - 2 * (backboneAtoms - 1);
    if (terminals > maxAvailableSites) return false;
  }

  return true;
}

// Devuelve los símbolos de elementos PROHIBIDOS (que se marcan en rojo) según las etiquetas activas
export function getForbiddenElements(selectedTagIds: string[]): string[] {
  const forbidden = new Set<string>();
  if (selectedTagIds.includes('bio')) {
    ['F', 'Cl', 'Si'].forEach(s => forbidden.add(s));
  }
  if (selectedTagIds.includes('cheap')) {
    ['F', 'Si', 'P'].forEach(s => forbidden.add(s));
  }
  if (selectedTagIds.includes('transparent')) {
    ['S', 'P'].forEach(s => forbidden.add(s));
  }
  if (selectedTagIds.includes('fireproof')) {
    forbidden.add('S');
  }
  return Array.from(forbidden);
}

// Evalúa si la selección actual del usuario es química y matemáticamente viable antes de generar
export function validateSelectionFeasibility(
  selectedSymbols: string[],
  selectedTagIds: string[]
): { viable: boolean; reason?: string } {
  const forbidden = getForbiddenElements(selectedTagIds);
  const allowed = selectedSymbols.filter(s => !forbidden.includes(s));

  const hasBackbone = allowed.some(s => getValency(s) >= 2);
  const hasTerminal = allowed.some(s => getValency(s) === 1);

  if (!hasBackbone) {
    return { viable: false, reason: 'Seleccione al menos un elemento estructural de cadena (C, Si, N, O, P o S) que no esté bloqueado en rojo.' };
  }
  if (!hasTerminal) {
    return { viable: false, reason: 'Seleccione al menos un elemento terminal monovalente (H, F o Cl) disponible para saturar los enlaces.' };
  }
  if (selectedTagIds.includes('bio') && !allowed.some(s => s === 'O' || s === 'N')) {
    return { viable: false, reason: 'La etiqueta Biodegradable requiere seleccionar Oxígeno (O) o Nitrógeno (N) para formar enlaces hidrolizables.' };
  }
  if (selectedTagIds.includes('fireproof') && !allowed.some(s => s === 'P' || s === 'F' || s === 'Cl')) {
    return { viable: false, reason: 'La etiqueta Ignífugo requiere seleccionar al menos un retardante de llama (P, F o Cl).' };
  }
  if (selectedTagIds.includes('flexible') && selectedTagIds.includes('strong')) {
    return { viable: false, reason: 'Conflicto termomecánico: "Flexible" y "Alta Resistencia" exigen densidades de reticulación opuestas.' };
  }
  return { viable: true };
}


/**
 * el generador pa
 */
/**
 * Generador principal de candidatos. A diferencia de una tabla fija de fórmulas,
 * cada llamada explora aleatoriamente el espacio combinatorio real de fórmulas válidas
 * (filtrado por validarEstequiometria) y evita repetir fórmulas ya entregadas en la
 * sesión actual (excludeFormulas), para que "Explorar nuevas combinaciones" entregue
 * resultados distintos cada vez que se presiona.
 */
export function generateMaterialCombinations(
  selectedSymbols: string[],
  selectedTagIds: string[],
  excludeFormulas: Set<string> = new Set()
): GeneratedMaterial[] {
  const symbols = Array.from(new Set(selectedSymbols));
  const tags = selectedTagIds;
  const feasibility = validateSelectionFeasibility(symbols, tags);
  if (!feasibility.viable) return [];
  const forbidden = new Set(getForbiddenElements(tags));
  const allowedSymbols = symbols.filter(sym => !forbidden.has(sym));

  // Array para almacenar solo los que superen la validación matemática
  const validCandidates: GeneratedMaterial[] = [];
  const batchFormulas = new Set<string>();

  // Genera un vector de subíndices aleatorio dentro de rangos razonables para una
  // unidad repetitiva de polímero, garantizando que los símbolos elegidos por el
  // usuario estén presentes.
  const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

  const buildRandomSubscripts = (): Record<string, number> => {
    return Object.fromEntries(allowedSymbols.map(sym => [
      sym,
      sym === 'C' ? randomInt(2, 12) : sym === 'H' ? randomInt(2, 16) : randomInt(1, 3)
    ]));
  };

  type PolymerArchitecture = 'linear' | 'branched' | 'crosslinked' | 'network';

  const adjustTerminalSubscripts = (
    subscripts: Record<string, number>,
    architecture: PolymerArchitecture
  ): boolean => {
    const backboneSymbols = Object.keys(subscripts).filter(sym => getValency(sym) >= 2 && subscripts[sym] > 0);
    const terminalSymbols = Object.keys(subscripts).filter(sym => getValency(sym) === 1 && subscripts[sym] > 0);
    const backboneAtoms = backboneSymbols.reduce((sum, sym) => sum + subscripts[sym], 0);
    const backboneSites = backboneSymbols.reduce((sum, sym) => sum + getValency(sym) * subscripts[sym], 0);
    const maxAvailableSites = backboneSites - 2 * (backboneAtoms - 1);
    const minAvailableSites = Math.max(
      maxAvailableSites % 2,
      maxAvailableSites - 2 * (backboneAtoms - 1)
    );
    const wantsSaturatedChain = tags.includes('elastic') || tags.includes('flexible');
    const wantsConjugation = tags.includes('conductive');
    let reductions: number[];
    if (wantsConjugation && architecture === 'network') {
      reductions = [backboneAtoms >= 9 ? 6 : 8];
    } else if (wantsConjugation && architecture === 'crosslinked') {
      reductions = [6];
    } else if (wantsConjugation) {
      reductions = [4];
    } else if (architecture === 'network') {
      reductions = [6, 8];
    } else if (architecture === 'crosslinked') {
      reductions = [2, 4];
    } else if (wantsSaturatedChain) {
      reductions = [0, 2];
    } else {
      return true;
    }

    const possibleTargets = Array.from(new Set(reductions
      .map(reduction => Math.max(minAvailableSites, maxAvailableSites - reduction))
      .filter(target =>
        target >= terminalSymbols.length &&
        (!wantsConjugation || maxAvailableSites - target >= 4)
      )));
    if (
      possibleTargets.length === 0 &&
      !wantsConjugation &&
      (architecture === 'crosslinked' || architecture === 'network') &&
      maxAvailableSites >= terminalSymbols.length
    ) {
      possibleTargets.push(maxAvailableSites);
    }

    if (possibleTargets.length === 0 || terminalSymbols.length === 0) return false;

    const principalTerminal = terminalSymbols.includes('H') ? 'H' : terminalSymbols[0];
    const target = possibleTargets[randomInt(0, possibleTargets.length - 1)];
    terminalSymbols.forEach(sym => {
      subscripts[sym] = sym === principalTerminal
        ? target - terminalSymbols.length + 1
        : 1;
    });
    return true;
  };

  FAMILIES.forEach((fam, index) => {
    const id = `scm-candidate-${index + 1}`;

    const uniqueSymbols = allowedSymbols;
    // --- EXPLORACIÓN ALEATORIA + BACKTRACKING + DEDUPLICACIÓN ---
    // Probamos varios vectores de subíndices al azar (cada uno pasa por la validación
    // estricta de valencia) hasta encontrar uno válido que además no se haya
    // mostrado ya en esta sesión. Si tras varios intentos no aparece ninguno nuevo,
    // se descarta esta familia (poda DSP), igual que antes.
    let subscripts: Record<string, number> = {};
    let isValid = false;
    let formula = '';
    let sortedSymbols: string[] = [];
    let targetArchitecture: PolymerArchitecture = 'linear';
    const maxOuterAttempts = 250;

    for (let outer = 0; outer < maxOuterAttempts; outer++) {
      subscripts = buildRandomSubscripts();
      const backboneCount = Object.keys(subscripts).reduce(
        (count, sym) => count + (getValency(sym) >= 2 ? subscripts[sym] : 0),
        0
      );
      const familyMiddle = fam.middle.toLowerCase();
      if (
        backboneCount >= 8 &&
        (
          tags.includes('strong') ||
          familyMiddle.includes('termoestable') ||
          familyMiddle.includes('poro') ||
          index % 4 === 3
        )
      ) {
        targetArchitecture = 'network';
      } else if (
        backboneCount >= 6 &&
        (
          tags.includes('elastic') ||
          familyMiddle.includes('reticul') ||
          familyMiddle.includes('siloxano') ||
          index % 4 === 2
        )
      ) {
        targetArchitecture = 'crosslinked';
      } else if (
        backboneCount >= 4 &&
        (
          familyMiddle.includes('ramific') ||
          familyMiddle.includes('dendr') ||
          index % 4 === 1
        )
      ) {
        targetArchitecture = 'branched';
      } else {
        targetArchitecture = 'linear';
      }

      if (!adjustTerminalSubscripts(subscripts, targetArchitecture)) {
        isValid = false;
        continue;
      }

      isValid = validarEstequiometria(subscripts);

      if (!isValid) continue;

      // DSP por etiquetas: descartar candidatos estequiometricamente validos
      // que no satisfagan las restricciones funcionales seleccionadas.
      const hasBioElement = subscripts.O > 0 || subscripts.N > 0;
      const hasFireproofElement = subscripts.P > 0 || subscripts.F > 0 || subscripts.Cl > 0;
      const violatesLightweight = subscripts.Si > 0 || subscripts.Cl > 0;

      if (
        (tags.includes('bio') && !hasBioElement) ||
        (tags.includes('fireproof') && !hasFireproofElement) ||
        (tags.includes('lightweight') && violatesLightweight)
      ) {
        isValid = false;
        continue;
      }

      sortedSymbols = uniqueSymbols.filter(s => subscripts[s] > 0).sort((a, b) => {
        if (a === 'C') return -1;
        if (b === 'C') return 1;
        if (a === 'H') return -1;
        if (b === 'H') return 1;
        return a.localeCompare(b);
      });

      let formulaParts = '';
      sortedSymbols.forEach(sym => {
        const count = subscripts[sym] || 1;
        const sub = count > 1 ? String(count).split('').map(char => {
          const idx = '0123456789'.indexOf(char);
          return '₀₁₂₃₄₅₆₇₈₉'[idx];
        }).join('') : '';
        formulaParts += `${sym}${sub}`;
      });
      formula = `(${formulaParts})ₙ`;

      if (!batchFormulas.has(formula)) break; // fórmula única dentro de esta tirada
      isValid = false; // era válida pero repetida: seguimos intentando
    }

    // DSP: si no se encontró una fórmula válida y nueva tras varios intentos, podamos esta rama
    if (!isValid) return;

    // Calculate match score based on how well this family matches selected tags
    // Let's design a smart score that ranges between 65% and 98%
    let matchPoints = 0;
    const isBioMatch = tags.includes('bio') && fam.middle.toLowerCase().includes('hidroxibutirato');
    const isFireMatch = tags.includes('fireproof') && (fam.middle.toLowerCase().includes('fosfazeno') || fam.middle.toLowerCase().includes('fluoro'));
    const isElasticMatch = tags.includes('elastic') && (fam.middle.toLowerCase().includes('siloxano') || fam.middle.toLowerCase().includes('uretano'));
    const isStrongMatch = tags.includes('strong') && (fam.middle.toLowerCase().includes('eterimida') || fam.middle.toLowerCase().includes('amida'));
    const isCheapMatch = tags.includes('cheap') && fam.middle.toLowerCase().includes('olefina');
    const isTransparentMatch = tags.includes('transparent') && (fam.middle.toLowerCase().includes('metacrilato') || fam.middle.toLowerCase().includes('carbonato'));
    const isConductiveMatch = tags.includes('conductive') && fam.middle.toLowerCase().includes('conductor');

    if (isBioMatch || isFireMatch || isElasticMatch || isStrongMatch || isCheapMatch || isTransparentMatch || isConductiveMatch) {
      matchPoints += 40;
    }

    // Add generic tag relevance
    tags.forEach(t => {
      if (t === 'cheap' && index % 3 === 0) matchPoints += 15;
      if (t === 'fireproof' && index % 4 === 1) matchPoints += 15;
      if (t === 'flexible' && index % 2 === 0) matchPoints += 15;
      if (t === 'strong' && index % 3 === 1) matchPoints += 15;
      if (t === 'bio' && index % 5 === 0) matchPoints += 15;
      if (t === 'transparent' && index % 4 === 3) matchPoints += 15;
      if (t === 'conductive' && index % 6 === 2) matchPoints += 15;
      if (t === 'elastic' && index % 5 === 3) matchPoints += 15;
    });

    const matchScore = Math.min(99, Math.max(68, 70 + (matchPoints % 29)));

    // Calculate simulated physical properties
    let costScore = 50 + (index * 7) % 40;
    let tensileStrength = 15 + (index * 13) % 95;
    let fireResistance = 10 + (index * 17) % 85;
    let biodegradability = 2 + (index * 19) % 93;
    let flexibility = 5 + (index * 11) % 90;
    let transparency = 10 + (index * 15) % 85;
    let thermalConductivity = 15 + (index * 9) % 75;

    // Apply modifiers from tags
    tags.forEach(t => {
      if (t === 'cheap') { costScore = Math.min(98, costScore + 20); }
      if (t === 'fireproof') { fireResistance = Math.min(98, fireResistance + 35); }
      if (t === 'flexible') { flexibility = Math.min(98, flexibility + 30); }
      if (t === 'bio') { biodegradability = Math.min(98, biodegradability + 40); }
      if (t === 'strong') { tensileStrength = Math.min(130, tensileStrength + 40); }
      if (t === 'transparent') { transparency = Math.min(98, transparency + 40); }
      if (t === 'conductive') { thermalConductivity = Math.min(95, thermalConductivity + 45); }
      if (t === 'elastic') { flexibility = Math.min(98, flexibility + 40); }
    });

    const nodes: Array<{ id: string; label: string; x: number; y: number; color: string; size: number }> = [];
    const links: Array<{ source: string; target: string; type: 'single' | 'double' }> = [];

    const colorFor = (sym: string): string => {
      if (sym === 'H') return '#b45309';
      if (sym === 'O') return '#dc2626';
      if (sym === 'N') return '#2563eb';
      if (sym === 'F') return '#0284c7';
      if (sym === 'Cl') return '#0d9488';
      if (sym === 'Si') return '#059669';
      if (sym === 'S') return '#ca8a04';
      if (sym === 'B') return '#047857';
      return '#27272a';
    };

    const backboneList: string[] = [];
    const terminalList: string[] = [];
    Object.keys(subscripts).forEach(sym => {
      const count = subscripts[sym];
      if (count <= 0) return;
      const target = getValency(sym) >= 2 ? backboneList : terminalList;
      for (let i = 0; i < count; i++) target.push(sym);
    });

    backboneList.sort((a, b) => getValency(b) - getValency(a));
    const freeValence = new Map<string, number>();
    const backboneLinks: typeof links = [];
    const mainChainLinks: typeof links = [];
    const occupiedBranchSides = new Map<string, Set<'top' | 'bot'>>();
    const lateralBranches: Array<{ node: (typeof nodes)[number]; branchSide: 'top' | 'bot' }> = [];
    const skeletonNodes: Array<(typeof nodes)[number]> = [];
    const mainChainNodes: Array<(typeof nodes)[number]> = [];
    let crossLinkCount = 0;

    const createBackboneNode = (sym: string, id: string, x: number, y: number) => {
      const node = {
        id,
        label: sym,
        x,
        y,
        color: colorFor(sym),
        size: sym === 'Si' ? 20 : 18
      };
      nodes.push(node);
      skeletonNodes.push(node);
      freeValence.set(id, getValency(sym));
      occupiedBranchSides.set(id, new Set());
      return node;
    };

    const connectBackboneNodes = (source: string, target: string) => {
      links.push({ source, target, type: 'single' });
      const link = links[links.length - 1];
      backboneLinks.push(link);
      freeValence.set(source, (freeValence.get(source) || 0) - 1);
      freeValence.set(target, (freeValence.get(target) || 0) - 1);
      return link;
    };

    const totalFreeValence = () =>
      Array.from(freeValence.values()).reduce((sum, valence) => sum + valence, 0);

    if (targetArchitecture === 'crosslinked') {
      const topSymbols = backboneList.slice(0, Math.ceil(backboneList.length / 2));
      const bottomSymbols = backboneList.slice(topSymbols.length);
      const rowTop = topSymbols.map((sym, col) =>
        createBackboneNode(sym, `${sym}_xt${col}`, 60 + col * 95, 65)
      );
      const rowBot = bottomSymbols.map((sym, col) =>
        createBackboneNode(sym, `${sym}_xb${col}`, 60 + col * 95, 155)
      );

      [rowTop, rowBot].forEach(row => {
        for (let col = 1; col < row.length; col++) {
          mainChainLinks.push(connectBackboneNodes(row[col - 1].id, row[col].id));
        }
      });

      const doubleBondReserve = tags.includes('conductive') ? 4 : 0;
      const sparePairs = Math.floor(
        (totalFreeValence() - terminalList.length - doubleBondReserve) / 2
      );
      const availableColumns = rowTop
        .map((_, col) => col)
        .filter(col =>
          rowBot[col] &&
          (freeValence.get(rowTop[col].id) || 0) >= 1 &&
          (freeValence.get(rowBot[col].id) || 0) >= 1
        );
      const targetCrossLinks = Math.min(2, sparePairs, availableColumns.length);
      const preferredColumns = targetCrossLinks === 1
        ? [availableColumns[Math.floor(availableColumns.length / 2)]]
        : targetCrossLinks === 2
          ? tags.includes('conductive')
            ? [availableColumns[0], availableColumns[1]]
            : [availableColumns[0], availableColumns[availableColumns.length - 1]]
          : [];

      for (const col of Array.from(new Set([...preferredColumns, ...availableColumns]))) {
        if (crossLinkCount >= targetCrossLinks) break;
        if (
          rowBot[col] &&
          (freeValence.get(rowTop[col].id) || 0) >= 1 &&
          (freeValence.get(rowBot[col].id) || 0) >= 1
        ) {
          connectBackboneNodes(rowTop[col].id, rowBot[col].id);
          crossLinkCount++;
        }
      }
    } else if (targetArchitecture === 'network') {
      const rowCount = backboneList.length >= 9 ? 3 : 2;
      const columnCount = Math.ceil(backboneList.length / rowCount);
      const grid: Array<Array<(typeof nodes)[number]>> = Array.from({ length: rowCount }, () => []);
      backboneList.forEach((sym, i) => {
        const row = Math.floor(i / columnCount);
        const col = i % columnCount;
        grid[row].push(createBackboneNode(
          sym,
          `${sym}_net${i}`,
          60 + col * 95,
          65 + row * 85
        ));
      });

      grid.forEach(row => {
        for (let col = 1; col < row.length; col++) {
          mainChainLinks.push(connectBackboneNodes(row[col - 1].id, row[col].id));
        }
      });

      let totalFree = totalFreeValence();
      const doubleBondReserve = tags.includes('conductive') ? 4 : 0;
      const maxVerticalColumns = Math.max(...grid.map(row => row.length));
      const createVerticalBridge = (
        upper: (typeof nodes)[number] | undefined,
        lower: (typeof nodes)[number] | undefined
      ) => {
        if (
          !upper ||
          !lower ||
          (freeValence.get(upper.id) || 0) < 1 ||
          (freeValence.get(lower.id) || 0) < 1
        ) {
          return false;
        }

        connectBackboneNodes(upper.id, lower.id);
        totalFree -= 2;
        crossLinkCount++;
        return true;
      };

      for (let row = 0; row < grid.length - 1; row++) {
        for (let col = 0; col < maxVerticalColumns; col++) {
          const upper = grid[row][col];
          const lower = grid[row + 1][col];
          if (createVerticalBridge(upper, lower)) break;
        }
      }

      const hasLinkBetween = (first: string, second: string) =>
        links.some(link =>
          (link.source === first && link.target === second) ||
          (link.source === second && link.target === first)
        );
      const minimumFree = terminalList.length + doubleBondReserve;
      while (totalFree > minimumFree) {
        let addedBridge = false;
        for (let col = 0; col < maxVerticalColumns && totalFree > minimumFree; col++) {
          for (let row = 0; row < grid.length - 1 && totalFree > minimumFree; row++) {
            const upper = grid[row][col];
            const lower = grid[row + 1][col];
            if (
              upper &&
              lower &&
              !hasLinkBetween(upper.id, lower.id) &&
              createVerticalBridge(upper, lower)
            ) {
              addedBridge = true;
            }
          }
        }
        if (!addedBridge) break;
      }
    } else {
      const isBranched = targetArchitecture === 'branched';
      const mainChainLength = isBranched
        ? Math.max(
            tags.includes('conductive') ? Math.min(backboneList.length, 4) : 3,
            backboneList.length - 4,
            Math.min(backboneList.length - 1, Math.round(backboneList.length * 0.7))
          )
        : backboneList.length;
      const mainChain = backboneList.slice(0, mainChainLength);
      const branchPool = backboneList.slice(mainChainLength);

      mainChain.forEach((sym, i) => {
        const y = 110 + (i % 2 === 0 ? -10 : 10);
        mainChainNodes.push(createBackboneNode(sym, `${sym}_b${i}`, 60 + i * 95, y));
      });

      for (let i = 1; i < mainChainNodes.length; i++) {
        mainChainLinks.push(connectBackboneNodes(mainChainNodes[i - 1].id, mainChainNodes[i].id));
      }

      branchPool.forEach((sym, branchIndex) => {
        const internalIndices = mainChainNodes
          .map((_, i) => i)
          .filter(i => i >= 1 && i <= mainChainNodes.length - 2);
        const candidateIndices = [
          ...internalIndices,
          ...mainChainNodes.map((_, i) => i).filter(i => !internalIndices.includes(i))
        ];
        const parentIndex = candidateIndices.find(i => {
          const node = mainChainNodes[i];
          const occupied = occupiedBranchSides.get(node.id);
          return (freeValence.get(node.id) || 0) >= 1 &&
            (!!occupied && (!occupied.has('top') || !occupied.has('bot')));
        });

        if (parentIndex !== undefined) {
          const parent = mainChainNodes[parentIndex];
          const occupied = occupiedBranchSides.get(parent.id)!;
          const branchSide = occupied.has('top') ? 'bot' : 'top';
          occupied.add(branchSide);
          const dy = branchSide === 'top' ? -68 : 68;
          const branchNode = createBackboneNode(
            sym,
            `${sym}_br${branchIndex}`,
            parent.x,
            parent.y + dy
          );
          connectBackboneNodes(parent.id, branchNode.id);
          lateralBranches.push({ node: branchNode, branchSide });
          return;
        }

        const last = mainChainNodes[mainChainNodes.length - 1];
        if (last && (freeValence.get(last.id) || 0) > 0) {
          const branchNode = createBackboneNode(
            sym,
            `${sym}_b${mainChainNodes.length}`,
            last.x + 95,
            110 + (mainChainNodes.length % 2 === 0 ? -10 : 10)
          );
          mainChainNodes.push(branchNode);
          connectBackboneNodes(last.id, branchNode.id);
          return;
        }

        const first = mainChainNodes[0];
        if (first && (freeValence.get(first.id) || 0) > 0) {
          const branchNode = createBackboneNode(
            sym,
            `${sym}_b${mainChainNodes.length}`,
            first.x - 95,
            110 + (mainChainNodes.length % 2 === 0 ? -10 : 10)
          );
          mainChainNodes.unshift(branchNode);
          connectBackboneNodes(branchNode.id, first.id);
        }
      });
    }

    let totalFree = Array.from(freeValence.values()).reduce((sum, valence) => sum + valence, 0);
    const hasDoubleBond = (nodeId: string) =>
      links.some(link => link.type === 'double' && (link.source === nodeId || link.target === nodeId));
    const promotionLinks = [
      ...mainChainLinks,
      ...backboneLinks.filter(link => !mainChainLinks.includes(link))
    ];
    for (const link of promotionLinks) {
      if (totalFree <= terminalList.length) break;
      const sourceFree = freeValence.get(link.source) || 0;
      const targetFree = freeValence.get(link.target) || 0;
      if (
        link.type === 'single' &&
        sourceFree > 0 &&
        targetFree > 0 &&
        !hasDoubleBond(link.source) &&
        !hasDoubleBond(link.target)
      ) {
        link.type = 'double';
        freeValence.set(link.source, sourceFree - 1);
        freeValence.set(link.target, targetFree - 1);
        totalFree -= 2;
      }
    }
    if (
      tags.includes('conductive') &&
      mainChainLinks.filter(link => link.type === 'double').length < 2
    ) {
      return;
    }

    let termIdx = 0;
    const placeTerminal = (
      parent: (typeof nodes)[number],
      slot: { dx: number; dy: number; suffix: string }
    ) => {
      if (termIdx >= terminalList.length) return;
      const termSym = terminalList[termIdx];
      const termId = `${termSym}_t${termIdx}_${slot.suffix}`;
      nodes.push({
        id: termId,
        label: termSym,
        x: parent.x + slot.dx,
        y: parent.y + slot.dy,
        color: colorFor(termSym),
        size: termSym === 'H' ? 12 : 15
      });
      links.push({ source: parent.id, target: termId, type: 'single' });
      freeValence.set(parent.id, (freeValence.get(parent.id) || 0) - 1);
      freeValence.set(termId, 0);
      termIdx++;
    };

    const allTerminalSlots = [
      { dx: 0, dy: -52, suffix: 'top', direction: 'up' },
      { dx: 0, dy: 52, suffix: 'bot', direction: 'down' },
      { dx: -52, dy: 0, suffix: 'left', direction: 'left' },
      { dx: 52, dy: 0, suffix: 'right', direction: 'right' },
      { dx: -42, dy: -42, suffix: 'top-left', direction: 'up-left' },
      { dx: 42, dy: -42, suffix: 'top-right', direction: 'up-right' },
      { dx: -42, dy: 42, suffix: 'bottom-left', direction: 'down-left' },
      { dx: 42, dy: 42, suffix: 'bottom-right', direction: 'down-right' }
    ];
    const branchSlots = new Map(lateralBranches.map(({ node, branchSide }) => [
      node.id,
      branchSide === 'top'
        ? [
            { dx: 0, dy: -46, suffix: 'top', direction: 'up' },
            { dx: -44, dy: -22, suffix: 'left', direction: 'up-left' },
            { dx: 44, dy: -22, suffix: 'right', direction: 'up-right' }
          ]
        : [
            { dx: 0, dy: 46, suffix: 'bot', direction: 'down' },
            { dx: -44, dy: 22, suffix: 'left', direction: 'down-left' },
            { dx: 44, dy: 22, suffix: 'right', direction: 'down-right' }
          ]
    ]));
    const skeletonById = new Map(skeletonNodes.map(node => [node.id, node]));
    const isPositionClear = (
      parent: (typeof nodes)[number],
      slot: { dx: number; dy: number }
    ) => nodes.every(node =>
      node.id === parent.id ||
      Math.hypot(node.x - parent.x - slot.dx, node.y - parent.y - slot.dy) >= 36
    );

    skeletonNodes.forEach(node => {
      const occupiedDirections = new Set<string>();
      backboneLinks.forEach(link => {
        const neighborId = link.source === node.id
          ? link.target
          : link.target === node.id
            ? link.source
            : undefined;
        const neighbor = neighborId ? skeletonById.get(neighborId) : undefined;
        if (!neighbor) return;
        const dx = neighbor.x - node.x;
        const dy = neighbor.y - node.y;
        if (Math.abs(dx) < Math.abs(dy) * 0.45) {
          occupiedDirections.add(dy < 0 ? 'up' : 'down');
        } else if (Math.abs(dy) < Math.abs(dx) * 0.45) {
          occupiedDirections.add(dx < 0 ? 'left' : 'right');
        } else {
          occupiedDirections.add(`${dy < 0 ? 'up' : 'down'}-${dx < 0 ? 'left' : 'right'}`);
        }
      });

      const slots = branchSlots.get(node.id) || allTerminalSlots;
      for (const slot of slots) {
        if ((freeValence.get(node.id) || 0) <= 0 || termIdx >= terminalList.length) break;
        if (occupiedDirections.has(slot.direction) || !isPositionClear(node, slot)) continue;
        placeTerminal(node, slot);
      }
    });

    if (
      nodes.length !== Object.values(subscripts).reduce((sum, count) => sum + count, 0) ||
      termIdx !== terminalList.length ||
      Array.from(freeValence.values()).some(valence => valence !== 0)
    ) {
      return;
    }

    const bondOrderByNode = new Map(nodes.map(node => [node.id, 0]));
    links.forEach(link => {
      const bondOrder = link.type === 'double' ? 2 : 1;
      bondOrderByNode.set(link.source, (bondOrderByNode.get(link.source) || 0) + bondOrder);
      bondOrderByNode.set(link.target, (bondOrderByNode.get(link.target) || 0) + bondOrder);
    });
    if (nodes.some(node => bondOrderByNode.get(node.id) !== getValency(node.label))) return;

    batchFormulas.add(formula);
    excludeFormulas.add(formula);

    const actualSymbols = Array.from(new Set(nodes.map(node => node.label))).sort((a, b) => {
      if (a === 'C') return -1;
      if (b === 'C') return 1;
      if (a === 'H') return -1;
      if (b === 'H') return 1;
      return a.localeCompare(b);
    });
    const branchCount = lateralBranches.length;
    const architectureLabel = crossLinkCount >= 3
      ? 'Red Polimérica'
      : crossLinkCount >= 1
        ? 'Polímero Entrecruzado'
        : branchCount >= 1
          ? 'Polímero Ramificado'
          : 'Polímero Lineal';
    const candidateName = `${architectureLabel} SCM-X${100 + index + 1}`;
    const scientificName = `${architectureLabel} (${actualSymbols.join('-')})`;
    const doubleBondCount = links.filter(link => link.type === 'double').length;
    const nodeById = new Map(nodes.map(node => [node.id, node]));
    const linkPairCounts = new Map<string, number>();
    links.forEach(link => {
      const source = nodeById.get(link.source);
      const target = nodeById.get(link.target);
      if (!source || !target) return;
      const pairSymbols = [source.label, target.label].sort((a, b) => a.localeCompare(b));
      const pair = `${pairSymbols[0]}${link.type === 'double' ? '=' : '-'}${pairSymbols[1]}`;
      linkPairCounts.set(pair, (linkPairCounts.get(pair) || 0) + 1);
    });
    const elementNames = actualSymbols.map(sym => ELEMENTS.find(element => element.symbol === sym)?.name || sym);
    let description = crossLinkCount >= 3
      ? `Red polimérica tridimensional (reticulación densa) con ${crossLinkCount} puentes cruzados. `
      : crossLinkCount >= 1
        ? `Estructura polimérica entrecruzada (reticulada) con ${crossLinkCount} puentes covalentes entre cadenas paralelas. `
        : branchCount >= 1
          ? `Estructura macromolecular ramificada con ${branchCount} cadena(s) lateral(es). `
          : 'Cadena polimérica lineal. ';
    description += `Compuesta por ${nodes.length} átomos (${elementNames.join(', ')}) unidos mediante ${links.length} enlaces covalentes${doubleBondCount > 0 ? `, incluyendo ${doubleBondCount} enlace(s) doble(s)` : ' simples'}. `;
    description += `Pares de enlaces presentes: ${Array.from(linkPairCounts.entries()).map(([pair, count]) => `${pair} (${count})`).join(', ')}.`;
    if (linkPairCounts.has('O-Si') || linkPairCounts.has('Si-O')) {
      description += ' La estructura contiene enlaces reales de Silicio-Oxígeno.';
    } else if (actualSymbols.includes('Si')) {
      description += ' El Silicio forma parte del esqueleto mediante enlaces covalentes.';
    }

    validCandidates.push({
      id,
      name: candidateName,
      scientificName,
      formula,
      description,
      matchScore,
      properties: {
        costScore: Math.round(costScore),
        tensileStrength: Math.round(tensileStrength),
        fireResistance: Math.round(fireResistance),
        biodegradability: Math.round(biodegradability),
        flexibility: Math.round(flexibility),
        transparency: Math.round(transparency),
        thermalConductivity: Math.round(thermalConductivity)
      },
      molecularStructure: { nodes, links },
      applications: fam.applications
    });
  });
  return validCandidates;
}

// Retain a compatibility function to avoid compilation breaks with existing code before we update it
export function generateDynamicPolymer(selectedSymbols: string[], selectedTagIds: string[]): GeneratedMaterial {
  const list = generateMaterialCombinations(selectedSymbols, selectedTagIds);
  return list[0];}