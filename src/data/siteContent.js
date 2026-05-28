export const wellnessTips = [
  {
    title: 'Hidratación consciente',
    icon: 'linear-icon-drop2',
    summary: 'Bebe agua de forma constante y complementa con fórmulas de apoyo celular.',
    actions: ['Vaso al despertar', 'Recordatorio cada 2 h', 'Evitar azúcares en bebidas'],
  },
  {
    title: 'Rutina de cuidado personal',
    icon: 'linear-icon-heart',
    summary: 'Pequeños hábitos diarios generan resultados visibles en semanas.',
    actions: ['Limpieza suave', 'Hidratación mañana/noche', 'Productos naturales'],
  },
  {
    title: 'Alimentación balanceada',
    icon: 'linear-icon-leaf',
    summary: 'Combina suplementos con comidas reales, verduras y proteína de calidad.',
    actions: ['Plato colorido', 'Horarios regulares', 'Suplemento según objetivo'],
  },
  {
    title: 'Descanso y recuperación',
    icon: 'linear-icon-moon',
    summary: 'El sueño reparador potencia el bienestar físico y mental.',
    actions: ['Rutina nocturna', 'Menos pantallas', 'Ambiente oscuro y fresco'],
  },
]

export const activationPackages = [
  {
    key: 'basico',
    name: 'BÁSICO',
    priceBs: 1050,
    points: 100,
    productCount: 8,
    image: new URL('../assets/images/mosaic-2.png', import.meta.url).href,
    description: 'Ideal para tu primera activación con productos esenciales del catálogo.',
    items: [
      { productKey: 'viima-agua', qty: 2 },
      { productKey: 'big-bust', qty: 2 },
      { productKey: 'oscars', qty: 2 },
      { productKey: 'diaben-t', qty: 2 },
    ],
  },
  {
    key: 'avanzado',
    name: 'AVANZADO',
    priceBs: 2700,
    points: 300,
    productCount: 20,
    image: new URL('../assets/images/productos.png', import.meta.url).href,
    description: 'Mayor variedad para probar, consumir y empezar a compartir con clientes.',
    items: [
      { productKey: 'viima-agua', qty: 4 },
      { productKey: 'vital-greens', qty: 3 },
      { productKey: 'diaben-t', qty: 3 },
      { productKey: 'big-bust', qty: 4 },
      { productKey: 'oscars', qty: 3 },
      { productKey: 'skin-renew', qty: 3 },
    ],
  },
  {
    key: 'profesional',
    name: 'PROFESIONAL',
    priceBs: 5400,
    points: 600,
    productCount: 45,
    image: new URL('../assets/images/lider.png', import.meta.url).href,
    description: 'Stock sólido para distribuidores que quieren rotación constante.',
    items: [
      { productKey: 'viima-agua', qty: 8 },
      { productKey: 'vital-greens', qty: 7 },
      { productKey: 'diaben-t', qty: 7 },
      { productKey: 'big-bust', qty: 8 },
      { productKey: 'oscars', qty: 7 },
      { productKey: 'skin-renew', qty: 8 },
    ],
  },
  {
    key: 'fundador',
    name: 'FUNDADOR',
    priceBs: 10800,
    points: 1200,
    productCount: 90,
    featured: true,
    image: new URL('../assets/images/family-tbn.png', import.meta.url).href,
    description: 'El paquete más completo para líderes que arrancan con visión de negocio.',
    items: [
      { productKey: 'viima-agua', qty: 16 },
      { productKey: 'vital-greens', qty: 15 },
      { productKey: 'diaben-t', qty: 15 },
      { productKey: 'big-bust', qty: 15 },
      { productKey: 'oscars', qty: 15 },
      { productKey: 'skin-renew', qty: 14 },
    ],
  },
]

/** @deprecated Usar activationPackages */
export const packages = activationPackages

export function formatBs(value) {
  return new Intl.NumberFormat('es-BO', {
    style: 'currency',
    currency: 'BOB',
    minimumFractionDigits: 0,
  }).format(value)
}

export const businessSteps = [
  {
    step: 1,
    title: 'Regístrate como distribuidor',
    description: 'Crea tu cuenta en la plataforma oficial y completa tu perfil con datos de contacto.',
  },
  {
    step: 2,
    title: 'Elige tu paquete inicial',
    description: 'Selecciona un paquete acorde a tu objetivo: consumo personal, ventas o expansión de red.',
  },
  {
    step: 3,
    title: 'Capacítate con el equipo',
    description: 'Accede a webinars, guías y mentoría para dominar productos y procesos de pedido.',
  },
  {
    step: 4,
    title: 'Comparte y haz seguimiento',
    description: 'Usa fichas visuales, testimonios y un calendario simple para dar seguimiento a clientes.',
  },
  {
    step: 5,
    title: 'Escala con el plan de compensación',
    description: 'Combina ventas directas, recomendaciones y desarrollo de equipo según tus metas.',
  },
]

export const youthHighlights = [
  { stat: '18–30', label: 'Edad objetivo del programa' },
  { stat: '30 días', label: 'Plan de arranque guiado' },
  { stat: '100%', label: 'Formación digital incluida' },
]

export const youthBenefits = [
  'Horarios flexibles compatibles con estudios o trabajo',
  'Mentoría de líderes jóvenes con resultados comprobados',
  'Herramientas digitales para vender en redes sociales',
  'Comunidad de apoyo y retos mensuales',
]

export const testimonials = [
  {
    name: 'María Fernández',
    role: 'Distribuidora · 2 años',
    quote: 'Empecé recomendando productos a mi familia. Hoy tengo clientes recurrentes y un ingreso extra estable.',
    image: new URL('../assets/images/leader-1.svg', import.meta.url).href,
  },
  {
    name: 'Carlos Mendoza',
    role: 'Líder regional',
    quote: 'La clave fue la constancia y la formación. TBN me dio estructura, no solo catálogo.',
    image: new URL('../assets/images/leader-2.svg', import.meta.url).href,
  },
  {
    name: 'Ana Lucía Ríos',
    role: 'Emprendedora joven',
    quote: 'Combino mis estudios con ventas online. Los materiales visuales facilitan mucho la conversación.',
    image: new URL('../assets/images/leader-3.svg', import.meta.url).href,
  },
  {
    name: 'Jorge Vargas',
    role: 'Distribuidor · La Paz',
    quote: 'El plan es claro: ventas, equipo y reconocimiento. Saber a dónde voy me mantiene motivado.',
    image: new URL('../assets/images/leader-4.svg', import.meta.url).href,
  },
]
