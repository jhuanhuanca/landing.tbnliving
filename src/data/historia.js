/**
 * Medios: coloca tus archivos en public/videos/ y public/images/equipo/
 * - historia-hero.mp4 (fondo del hero)
 * - historia-presentacion.mp4 (modal al pulsar "Ver el vídeo")
 * - fundador-1.jpg … fundador-4.jpg, colaborador-1.jpg … (fotos circulares)
 */

const placeholderLeader = (n) =>
  new URL(`../assets/images/leader-${n}.svg`, import.meta.url).href

export const historiaMedia = {
  /** Ruta desde public/ — sustituye cuando tengas el MP4 */
  heroVideoSrc: '/videos/historia-hero.mp4',
  modalVideoSrc: '/videos/historia-presentacion.mp4',
  heroPoster: new URL('../assets/images/family-tbn.png', import.meta.url).href,
}

export const historiaHero = {
  title: 'Liderar con naturaleza',
  ctaLabel: 'Ver el vídeo',
}

export const missionVisionHistory = [
  {
    key: 'mision',
    icon: 'linear-icon-star',
    title: 'Nuestra misión',
    text:
      'Acercar el bienestar natural a hogares y emprendedores mediante productos de calidad, formación constante y una red que crece con valores de integridad, servicio y respeto por la vida.',
  },
  {
    key: 'vision',
    icon: 'linear-icon-heart',
    title: 'Nuestra visión',
    text:
      'Ser la compañía de bienestar y networking en Bolivia y la región que más confianza inspire: reconocida por su catálogo natural, su plan de compensación claro y una comunidad que transforma vidas.',
  },
  {
    key: 'historia-resumen',
    icon: 'linear-icon-leaf',
    title: 'Nuestra historia',
    text:
      'TBN Living nació del encuentro entre la pasión por la naturaleza y el deseo de construir oportunidades reales. Hoy unimos productos 100% naturales con un modelo de negocio que premia el esfuerzo individual y el trabajo en equipo.',
  },
]

export const whyChooseTbn = {
  title: 'Por qué elegir TBN Living',
  subtitle: 'Basados en la confianza, la innovación y el compromiso con la excelencia.',
  items: [
    { text: 'Productos naturales con fichas claras y respaldo de uso.' },
    { text: 'Red de distribución en crecimiento con mentoría y capacitación.' },
    { text: 'Plataforma digital para pedidos, comisiones y seguimiento.' },
    { text: 'Plan de compensación transparente con múltiples bonos.' },
  ],
}

export const founders = [
  {
    key: 'fundador-1',
    name: 'Fundador 1',
    role: 'CEO · Fundador',
    image: placeholderLeader(1),
    imagePath: '/images/equipo/fundador-1.jpg',
  },
  {
    key: 'fundador-2',
    name: 'Fundador 2',
    role: 'Cofundador',
    image: placeholderLeader(2),
    imagePath: '/images/equipo/fundador-2.jpg',
  },
  {
    key: 'fundador-3',
    name: 'Fundador 3',
    role: 'Cofundador',
    image: placeholderLeader(3),
    imagePath: '/images/equipo/fundador-3.jpg',
  },
  {
    key: 'fundador-4',
    name: 'Fundador 4',
    role: 'Dirección estratégica',
    image: placeholderLeader(4),
    imagePath: '/images/equipo/fundador-4.jpg',
  },
]

export const collaborators = [
  {
    key: 'colab-1',
    name: 'Colaborador 1',
    role: 'Liderazgo comercial',
    image: placeholderLeader(1),
    imagePath: '/images/equipo/colaborador-1.jpg',
  },
  {
    key: 'colab-2',
    name: 'Colaborador 2',
    role: 'Formación y eventos',
    image: placeholderLeader(2),
    imagePath: '/images/equipo/colaborador-2.jpg',
  },
  {
    key: 'colab-3',
    name: 'Colaborador 3',
    role: 'Operaciones',
    image: placeholderLeader(3),
    imagePath: '/images/equipo/colaborador-3.jpg',
  },
  {
    key: 'colab-4',
    name: 'Colaborador 4',
    role: 'Bienestar y producto',
    image: placeholderLeader(4),
    imagePath: '/images/equipo/colaborador-4.jpg',
  },
]

export const originStory = {
  title: 'Cómo empezó',
  lead: 'TBN Living nació de una promesa y una visión.',
  paragraphs: [
    'Con raíces en el compromiso por la salud integral, el proyecto comenzó con la convicción de que la naturaleza ofrece soluciones reales para el día a día. Un pequeño equipo probó fórmulas, escuchó a las familias y definió un catálogo honesto y fácil de compartir.',
    'Los años siguientes trajeron expansión del portafolio, los primeros distribuidores en Bolivia y la apuesta por la formación digital. La red creció con eventos presenciales y virtuales que unieron producto, negocio y comunidad.',
    'Hoy TBN Living integra plataforma de pedidos, plan de compensación estructurado y una cultura de liderazgo con valores. Seguimos construyendo historias de bienestar y emprendimiento sostenible en cada mercado donde llegamos.',
  ],
  growthTitle: 'Desde entonces, el crecimiento ha sido constante:',
}

export const growthMilestones = [
  { year: '2018', label: 'Lanzamiento de la marca y primeras líneas naturales' },
  { year: '2020', label: 'Red de distribuidores en Bolivia' },
  { year: '2023', label: 'Plataforma digital y capacitación en línea' },
  { year: '2026', label: 'Comunidad activa y eventos presenciales' },
]
