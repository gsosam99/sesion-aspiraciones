import type { Dimension } from "@/types";

// ══════════════════════════════════════════════════════════════
// HOY — Triángulo Naranja
// Promedio de la sesión actual (actualizar antes de cada sesión)
// ══════════════════════════════════════════════════════════════
export const BASELINE_VALUES: [number, number, number, number, number, number, number, number] = [
  7.27, // Dimensión 1: ADN Estratégico
  3.13, // Dimensión 2: Dónde jugamos
  7,    // Dimensión 3: Ritmo competitivo
  2.8,  // Dimensión 4: Frenamos competidores
  5.33, // Dimensión 5: Gestión del portafolio
  3.67, // Dimensión 6: Oferta de valor
  2.33, // Dimensión 7: Forma de operar
  3.47, // Dimensión 8: Cultura de excelencia
];

export const DIMENSIONS: Dimension[] = [
  {
    id: 1,
    title: "¿A qué se aproxima más nuestro ADN Estratégico?",
    labelLeft:
      'Invertimos en categorías que aún no existen, asumiendo el riesgo del error, pero asegurando el "first-mover advantage". Dictamos las reglas del mercado.',
    labelRight:
      "Observamos qué funciona en un mercado maduro y luego entramos con una ejecución superior, a mayor escala y menor costo. Optimizamos lo ya validado.",
    baseline: BASELINE_VALUES[0],
  },
  {
    id: 2,
    title: "¿Cómo definimos dónde jugamos?",
    labelLeft:
      "Nos enfocamos en explorar oportunidades de negocio sólo en sector de alimentos y bebidas en función a nuestro know-how y capacidades de ejecución.",
    labelRight:
      "Estamos dispuestos a explorar nuevas oportunidades de negocio aun cuando necesitamos desarrollar nuevas capacidades.",
    baseline: BASELINE_VALUES[1],
  },
  {
    id: 3,
    title: "En la competitividad, ¿cómo marcamos el ritmo?",
    labelLeft:
      "Estamos dispuestos a canibalizar nuestros propios productos antes de que la competencia lo haga. Lanzamos innovaciones que rompen los modelos de negocio tradicionales.",
    labelRight:
      "Protegemos nuestro portafolio a toda costa, mejorando procesos internos y respondiendo a los movimientos de los competidores solo cuando representan una amenaza real.",
    baseline: BASELINE_VALUES[2],
  },
  {
    id: 4,
    title: "¿Cómo frenamos a los competidores?",
    labelLeft:
      'Aprovechamos la infraestructura de "muchos años" para estar en cada momento de consumo. Somos una muralla de productos que bloquea la entrada a otros por pura presencia y volumen, sin importar rentabilidad.',
    labelRight:
      'Abandonamos las categorías no rentables para hacernos invencibles en nichos específicos de alto valor o alta lealtad, y donde hasta los "gigantes internacionales" no pueden competir por falta de localismo.',
    baseline: BASELINE_VALUES[3],
  },
  {
    id: 5,
    title: "¿Cómo gestionamos nuestro portafolio?",
    labelLeft:
      "Mantenemos precios bajos y procesos ultra-optimizados para romper la barrera de acceso a los consumidores. El margen es pequeño, pero la escala es alta.",
    labelRight:
      "Elevamos los estándares de calidad, empaque y mensajes para justificar precios más altos. Buscamos rentabilidad por unidad y nos alejamos de \"guerras de precios\".",
    baseline: BASELINE_VALUES[4],
  },
  {
    id: 6,
    title: "¿A qué se aproxima más nuestra oferta de valor?",
    labelLeft:
      "El enfoque está en la excelencia operativa, la logística y la calidad intrínseca de nuestros productos. El cliente compra porque el producto es bueno y está disponible.",
    labelRight:
      "El enfoque está en la data y la conexión emocional. Ofrecemos soluciones de vida para nuestros consumidores. El producto es solo el vehículo para una relación a largo plazo.",
    baseline: BASELINE_VALUES[5],
  },
  {
    id: 7,
    title: "¿Cómo somos en nuestra forma de operar?",
    labelLeft:
      "Mantenemos los procesos que nos hicieron líderes: estructuras por roles, comités de aprobación y jerarquías claras para evitar errores. Nos acotamos a nuestras capacidades.",
    labelRight:
      "Nos reestructuramos para funcionar como start-ups internas, con autonomía para fallar rápido y movernos a mayor velocidad. Fomentamos el aprendizaje y capacitamos continuamente a nuestra gente.",
    baseline: BASELINE_VALUES[6],
  },
  {
    id: 8,
    title: "¿A qué nos aproximamos más en la forma como logramos la excelencia?",
    labelLeft:
      "Nos enfocamos en la calidad consistente, el respeto por los procesos probados para mantener la excelencia. «Si no está roto, no lo arreglamos».",
    labelRight:
      "Cuestionamos sistemáticamente cada proceso. Buscamos eficiencias disruptivas mediante tecnologías y cambios de paradigmas. «Incluso lo que funciona hoy, puede ser arreglado mañana».",
    baseline: BASELINE_VALUES[7],
  },
];
