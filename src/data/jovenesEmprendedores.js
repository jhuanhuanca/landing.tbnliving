const img = (name) => new URL(`../assets/images/${name}`, import.meta.url).href

export const jovenesHero = {
  badge: 'TBN Jóvenes',
  title: 'Comunidad de',
  highlight: 'jóvenes emprendedores',
  titleEnd: 'de TBN Living',
  lead: 'Un espacio para aprender, vender con propósito y crecer sin dejar tus estudios ni tu ritmo de vida.',
  ctaLabel: 'Conocer el programa',
  mainImage: img('lider.png'),
  thumbs: [img('mosaic-2.png'), img('family-tbn.png')],
}

export const jovenesStats = {
  title: 'Impulso sin techo',
  items: [
    { value: '18–30', caption: 'Rango ideal para arrancar con mentoría cercana' },
    { value: '30 días', caption: 'Plan guiado de activación y primeras ventas' },
    { value: '100 %', caption: 'Formación digital y materiales oficiales incluidos' },
  ],
}

export const jovenesPlatform = {
  intro: 'TBN Jóvenes es la plataforma de crecimiento integral hecha',
  introBold: 'por jóvenes y para jóvenes.',
  body: 'Combinamos bienestar natural, herramientas digitales y comunidad para que construyas ingresos con ética, constancia y apoyo real.',
  tiles: [
    {
      type: 'info',
      icon: 'linear-icon-book',
      label: 'Material digital descargable para redes y seguimiento',
    },
    {
      type: 'photo',
      image: img('mosaic-4.png'),
      label: 'Viajes, eventos y experiencias con la red TBN',
    },
    {
      type: 'info',
      icon: 'linear-icon-leaf',
      label: 'Productos naturales con impacto en hogares y comunidad',
    },
    {
      type: 'photo',
      image: img('productos.png'),
      label: 'Encuentros presenciales y sesiones en vivo online',
    },
  ],
}

export const jovenesTabs = [
  {
    id: 'training',
    label: 'Entrenamiento constante',
    title: 'Queremos que seas un líder del mañana',
    lead: 'Capacitación práctica para vender, comunicar y sostener tu negocio desde el primer mes.',
    features: [
      {
        icon: 'linear-icon-star',
        title: 'Plan de arranque de 30 días',
        text: 'Metas semanales claras: catálogo, primeros clientes, contenido y evaluación.',
      },
      {
        icon: 'linear-icon-book',
        title: 'Guías y fichas visuales',
        text: 'Presenta productos con materiales listos para WhatsApp, Instagram o reuniones.',
      },
      {
        icon: 'linear-icon-mic',
        title: 'Sesiones en vivo y mentoría',
        text: 'Acompañamiento de líderes jóvenes con experiencia en ventas y red.',
      },
    ],
    visual: img('family-tbn.png'),
    accent: img('mosaic-1.png'),
  },
  {
    id: 'community',
    label: 'Comunidad',
    title: 'Nadie empieza solo',
    lead: 'Retos mensuales, grupos de apoyo y cultura de celebrar avances, no solo resultados finales.',
    features: [
      {
        icon: 'linear-icon-users',
        title: 'Red de pares',
        text: 'Conecta con distribuidores de tu edad que combinan estudios, trabajo y emprendimiento.',
      },
      {
        icon: 'linear-icon-heart',
        title: 'Acompañamiento humano',
        text: 'Líderes disponibles para dudas de producto, pedidos y motivación.',
      },
      {
        icon: 'linear-icon-earth',
        title: 'Proyección regional',
        text: 'Participa en dinámicas locales y conoce historias de crecimiento en Bolivia y la región.',
      },
    ],
    visual: img('mosaic-2.png'),
    accent: img('lider.png'),
  },
  {
    id: 'join',
    label: 'Únete a TBN Jóvenes',
    title: 'Tu momento es ahora',
    lead: 'Regístrate, activa tu paquete y empieza con un plan que respeta tu tiempo y tus metas.',
    features: [
      {
        icon: 'linear-icon-user',
        title: 'Registro en minutos',
        text: 'Crea tu cuenta de distribuidor en la plataforma oficial TBN Living.',
      },
      {
        icon: 'linear-icon-cart',
        title: 'Catálogo listo para compartir',
        text: 'Productos de bienestar con argumentos claros y precios transparentes.',
      },
      {
        icon: 'linear-icon-increase',
        title: 'Plan de compensación',
        text: 'Varias formas de ingreso para escalar cuando tú decidas dar el siguiente paso.',
      },
    ],
    visual: img('productos.png'),
    accent: img('mosaic-3.jpeg'),
  },
]

export const jovenesTestimonials = {
  title: 'Una',
  highlight: 'comunidad',
  titleEnd: 'que comparte, aprende y emprende',
  subtitle: 'Gente real. Historias reales.',
  lead: 'Jóvenes que combinaron constancia y apoyo TBN para alcanzar sus metas.',
  ctaLabel: 'Ver todos los testimonios',
  ctaTo: '/afiliate/testimonios',
  items: [
    {
      name: 'Ana Lucía Ríos',
      country: 'Bolivia',
      quote:
        'Combino la universidad con ventas por WhatsApp. Los materiales visuales me ahorran tiempo y me dan confianza.',
      image: new URL('../assets/images/leader-3.svg', import.meta.url).href,
    },
    {
      name: 'Diego Salazar',
      country: 'Bolivia',
      quote:
        'En 90 días pasé de probar el catálogo a tener clientes fijos. La mentoría joven marca la diferencia.',
      image: new URL('../assets/images/leader-1.svg', import.meta.url).href,
    },
    {
      name: 'Valentina Mora',
      country: 'Bolivia',
      quote:
        'Me gusta que el plan sea claro: aprender, vender y crecer sin presión. TBN respeta mi ritmo.',
      image: new URL('../assets/images/leader-2.svg', import.meta.url).href,
    },
  ],
}

export const jovenesJoin = {
  images: {
    main: img('family-tbn.png'),
    orbit: [img('productos.png'), img('mosaic-2.png')],
  },
  line1: 'Sé parte de la',
  blocks: ['comunidad', 'TBN Jóvenes'],
  body: 'y transforma tu estilo de vida. Genera ingresos con un negocio independiente respaldado por productos naturales.',
  ctaLabel: 'Unirme al programa',
}
