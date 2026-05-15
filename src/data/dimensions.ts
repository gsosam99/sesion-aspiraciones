import type { Dimension } from "@/types";

// ══════════════════════════════════════════════════════════════
// LÍNEA BASE — Triángulo Naranja
// Cambia estos 8 números (del 1 al 9) con los valores actuales
// de tu empresa antes de la sesión.
// ══════════════════════════════════════════════════════════════
export const BASELINE_VALUES: [number, number, number, number, number, number, number, number] = [
  3, // Dimensión 1: ADN Estratégico
  5, // Dimensión 2: Dónde jugamos
  4, // Dimensión 3: Ritmo competitivo
  6, // Dimensión 4: Freno a competidores
  2, // Dimensión 5: Gestión del portafolio
  7, // Dimensión 6: Oferta de valor
  5, // Dimensión 7: Forma de operar
  4, // Dimensión 8: Excelencia
];

export const DIMENSIONS: Dimension[] = [
  {
    id: 1,
    title: "ADN Estratégico",
    labelLeft:
      "Dictamos las reglas del mercado. Primeros en categorías que aún no existen.",
    labelRight:
      "Optimizamos lo ya validado. Entramos con escala y menor costo.",
    baseline: BASELINE_VALUES[0],
  },
  {
    id: 2,
    title: "¿Dónde jugamos?",
    labelLeft:
      "Solo en alimentos y bebidas, con nuestro know-how y capacidades de ejecución.",
    labelRight:
      "Exploramos nuevas oportunidades aunque necesitemos desarrollar nuevas capacidades.",
    baseline: BASELINE_VALUES[1],
  },
  {
    id: 3,
    title: "Ritmo Competitivo",
    labelLeft:
      "Canibalizar nuestros propios productos antes de que la competencia lo haga.",
    labelRight:
      "Protegemos el portafolio y respondemos solo cuando hay una amenaza real.",
    baseline: BASELINE_VALUES[2],
  },
  {
    id: 4,
    title: "Freno a Competidores",
    labelLeft:
      "Infraestructura masiva en cada momento de consumo. Muralla de presencia y volumen.",
    labelRight:
      "Nichos de alto valor donde hasta los gigantes internacionales no pueden competir.",
    baseline: BASELINE_VALUES[3],
  },
  {
    id: 5,
    title: "Gestión del Portafolio",
    labelLeft:
      "Precios bajos y procesos ultra-optimizados. Margen pequeño, escala alta.",
    labelRight:
      "Calidad premium y precios superiores. Rentabilidad por unidad, sin guerras de precios.",
    baseline: BASELINE_VALUES[4],
  },
  {
    id: 6,
    title: "Oferta de Valor",
    labelLeft:
      "Excelencia operativa y logística. El cliente compra porque el producto es bueno y está disponible.",
    labelRight:
      "Data y conexión emocional. Soluciones de vida. El producto es el vehículo de una relación.",
    baseline: BASELINE_VALUES[5],
  },
  {
    id: 7,
    title: "Forma de Operar",
    labelLeft:
      "Estructuras por roles, comités y jerarquías claras. Nos acotamos a nuestras capacidades.",
    labelRight:
      "Start-ups internas con autonomía para fallar rápido. Aprendizaje y formación continua.",
    baseline: BASELINE_VALUES[6],
  },
  {
    id: 8,
    title: "Excelencia Operacional",
    labelLeft:
      "Calidad consistente y respeto por los procesos probados. «Si no está roto, no lo arreglemos».",
    labelRight:
      "Cuestionamos cada proceso. Eficiencias disruptivas. «Lo que funciona hoy puede mejorarse mañana».",
    baseline: BASELINE_VALUES[7],
  },
];
