export const PRODUCT_CATEGORIES = {
  cuidadoPersonal: 'cuidado-personal',
  suplementos: 'suplementos',
}

export const products = [
  {
    key: 'viima-agua',
    category: PRODUCT_CATEGORIES.suplementos,
    name: 'VIIMA AGUA',
    badge: 'Hidratación',
    tagline: 'Agua reestructurada para una hidratación celular superior',
    highlights: ['Hidratación profunda', 'Bienestar celular', 'Fórmula avanzada'],
    image: new URL('../assets/images/products/viima.png', import.meta.url).href,
    price: 89,
    usage: '1 sobre al día diluido en 500 ml de agua',
  },
  {
    key: 'diaben-t',
    category: PRODUCT_CATEGORIES.suplementos,
    name: 'DIABEN‑T',
    badge: 'Gotas',
    tagline: 'Aceites esenciales premium con enfoque en bienestar metabólico',
    highlights: ['Uso interno guiado', 'Fácil dosificación', 'Apoyo metabólico'],
    image: new URL('../assets/images/products/diabentin.png', import.meta.url).href,
    price: 55,
    usage: '3 gotas bajo la lengua, 2 veces al día',
  },
  {
    key: 'vital-greens',
    category: PRODUCT_CATEGORIES.suplementos,
    name: 'VITAL GREENS',
    badge: 'Polvo',
    tagline: 'Mezcla de superalimentos y fibras para complementar tu alimentación',
    highlights: ['Verdes concentrados', 'Energía natural', 'Fácil de mezclar'],
    image: new URL('../assets/images/products/viima.png', import.meta.url).href,
    price: 62,
    usage: '1 cucharada en agua o jugo, preferiblemente en la mañana',
  },
  {
    key: 'big-bust',
    category: PRODUCT_CATEGORIES.cuidadoPersonal,
    name: 'BIG BUST',
    badge: 'Roll-on',
    tagline: 'Mezcla de aceites esenciales y vegetales 100% naturales',
    highlights: ['Aplicación tópica', 'Rutina simple', 'Formato práctico'],
    image: new URL('../assets/images/products/bigbuss.png', import.meta.url).href,
    price: 42,
    usage: 'Aplicar con roll-on en la zona deseada, 2 veces al día',
  },
  {
    key: 'oscars',
    category: PRODUCT_CATEGORIES.cuidadoPersonal,
    name: "OSCAR'S",
    badge: 'Gotero',
    tagline: 'Óleo para barba con aceites vegetales y esenciales',
    highlights: ['Cuidado de barba', 'Aroma premium', 'Rutina diaria'],
    image: new URL('../assets/images/products/oscar.png', import.meta.url).href,
    price: 38,
    usage: '3–5 gotas en la palma, masajear sobre barba y piel',
  },
  {
    key: 'skin-renew',
    category: PRODUCT_CATEGORIES.cuidadoPersonal,
    name: 'SKIN RENEW',
    badge: 'Crema',
    tagline: 'Hidratación profunda con extractos botánicos para rostro y cuerpo',
    highlights: ['Textura ligera', 'Sin parabenos', 'Uso diario'],
    image: new URL('../assets/images/products/bigbuss.png', import.meta.url).href,
    price: 48,
    usage: 'Aplicar sobre piel limpia por la mañana y noche',
  },
]

export function productsByCategory(category) {
  if (!category) return products
  return products.filter((p) => p.category === category)
}

export function formatMoney(value) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(value)
}
