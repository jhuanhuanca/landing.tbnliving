/**
 * Imágenes: coloca tus archivos en public/images/bienestar/
 * Ver rutas en imagePath de cada ítem (fallback automático a assets actuales).
 */

const img = (name, fallback) => ({
  src: `/images/bienestar/${name}`,
  fallback: new URL(`../assets/images/${fallback}`, import.meta.url).href,
})

export const bienestarIntro = {
  label: 'Cuidar mi bienestar',
  title: 'Cuidarte',
  titleSuffix: 'es más fácil con TBN Living',
  subtitle:
    'Suplementos, cuidado personal y hábitos saludables para complementar tu estilo de vida por dentro y por fuera.',
  sidebar: {
    title: 'Nutricionales',
    brand: 'TBN Living',
    text:
      'Fórmulas naturales pensadas para hidratación, metabolismo y bienestar diario. Elige la línea que mejor se adapte a tu rutina.',
    linkLabel: 'Conoce más sobre el catálogo',
    linkTo: '/productos',
  },
}

export const bienestarCategories = [
  {
    key: 'general',
    title: 'Bienestar general',
    benefit: 'Ingredientes que pueden favorecer el sistema inmune y la energía diaria.',
    image: img('categoria-general.jpg', 'products/viima.png'),
    linkTo: '/productos/suplementos',
  },
  {
    key: 'especializada',
    title: 'Nutrición especializada',
    benefit: 'Apoyo metabólico y celular con dosificación clara y fácil de seguir.',
    image: img('categoria-especializada.jpg', 'products/diabentin.png'),
    linkTo: '/productos/suplementos',
  },
  {
    key: 'digestivo',
    title: 'Cuidado personal',
    benefit: 'Rutinas tópicas y productos naturales para uso diario en hogar.',
    image: img('categoria-cuidado.jpg', 'products/bigbuss.png'),
    linkTo: '/productos/cuidado-personal',
  },
]

export const productFormats = [
  {
    key: 'polvo',
    title: 'Polvo',
    description: 'Mezclas para diluir en agua o jugos. Ideales para rutinas matutinas.',
    image: img('formato-polvo.jpg', 'products/viima.png'),
  },
  {
    key: 'liquido',
    title: 'Líquido',
    description: 'Gotas y fórmulas líquidas de rápida absorción.',
    image: img('formato-liquido.jpg', 'products/diabentin.png'),
  },
  {
    key: 'topico',
    title: 'Tópico',
    description: 'Roll-on, cremas y aceites para aplicación directa.',
    image: img('formato-topico.jpg', 'products/bigbuss.png'),
  },
  {
    key: 'capsulas',
    title: 'Presentación variada',
    description: 'Formatos prácticos según cada línea del catálogo TBN.',
    image: img('formato-variado.jpg', 'products/oscar.png'),
  },
]

export const productFeatures = [
  {
    key: 'micelizacion',
    title: 'Ingredientes naturales',
    intro: 'Selección de compuestos botánicos y aceites esenciales con procesos controlados.',
    bullets: [
      { text: 'Mayor estabilidad de los nutrientes activos', bold: 'estabilidad' },
      { text: 'Mejor aprovechamiento en tu rutina diaria', bold: 'aprovechamiento' },
    ],
    image: img('feature-natural.jpg', 'mosaic-1.png'),
  },
  {
    key: 'patentados',
    title: 'Fórmulas TBN',
    intro: 'Líneas diseñadas para equilibrio entre bienestar, uso sencillo y respaldo de marca.',
    bullets: [
      { text: 'Mayor pureza en ingredientes' },
      { text: 'Dosificación clara en cada producto' },
      { text: 'Respaldo de capacitación y fichas' },
    ],
    image: img('feature-formulas.jpg', 'mosaic-2.png'),
  },
  {
    key: 'calidad',
    title: 'Calidad respaldada',
    intro:
      'Elaboración con estándares de calidad y acompañamiento comercial para distribuidores y consumidores.',
    bullets: [
      { text: 'Buenas prácticas de manufactura' },
      { text: 'Gestión responsable del catálogo' },
      { text: 'Formación continua para la red TBN' },
    ],
    image: img('feature-calidad.jpg', 'mosaic-3.png'),
  },
]

export const bienestarCta = {
  title: 'Conoce los productos de',
  brand: 'TBN Living',
  buttonLabel: 'Conocer productos',
  buttonTo: '/productos',
  personImage: img('cta-persona.jpg', 'family-tbn.png'),
}

export const bmiRanges = [
  { max: 18.5, label: 'Bajo peso', color: '#4a90d9', desc: 'Por debajo de 18,5' },
  { max: 24.9, label: 'Peso normal', color: '#54b144', desc: '18,5 a 24,9' },
  { max: 29.9, label: 'Sobrepeso', color: '#e6a817', desc: '25 a 29,9' },
  { max: Infinity, label: 'Obesidad', color: '#d64545', desc: '30 o más' },
]

export const retoBanner = {
  text: 'Si tu IMC no es el adecuado para tu talla, es momento de iniciar el',
  highlight: 'Reto 90',
  suffix: 'para llegar a tu peso ideal con acompañamiento TBN.',
  linkTo: '/descubre/bienestar',
}
