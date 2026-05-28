const img = (name) => new URL(`../assets/images/${name}`, import.meta.url).href

export const crearNegocioHero = {
  titleBefore: 'La oportunidad es',
  brand: 'TBN Living',
  titleAfter: 'la decisión es tuya',
  subtitle: 'Atrévete a transformar tu estilo de vida con bienestar natural y un plan de compensación claro.',
  ctaLabel: 'Registrarse en TBN Living',
  mainImage: img('family-tbn.png'),
  thumbs: [img('mosaic-2.png'), img('lider.png')],
  card: {
    title: 'Un pequeño cambio sí da grandes resultados.',
    text: 'Productos 100% naturales, comunidad que acompaña y herramientas digitales para que empieces tu negocio con confianza, desde Bolivia hacia el mundo.',
  },
}

export const crearNegocioPlan = {
  title: 'Nuestro plan de carrera te acompañará: solo tienes que usar y compartir',
  lead: '3 pasos para lograr el éxito de tu negocio en TBN Living como distribuidor independiente.',
  steps: [
    {
      step: 1,
      title: 'Adquiere tu membresía y consume los productos',
      description:
        'Actívate con un paquete acorde a tu meta, prueba el catálogo y vive la experiencia antes de recomendar.',
      tone: 'dark',
    },
    {
      step: 2,
      title: 'Comparte tu experiencia',
      description:
        'Cuenta tu historia con fichas visuales, redes sociales y seguimiento cercano a clientes y prospectos.',
      tone: 'mid',
    },
    {
      step: 3,
      title: 'Lidera equipos',
      description:
        'Forma y acompaña a nuevos distribuidores, aprovecha bonos del plan y escala con mentoría de líderes TBN.',
      tone: 'light',
    },
  ],
}

export const crearNegocioOpportunity = {
  portrait: img('lider.png'),
  title: 'Un negocio con grandes oportunidades de ganar y crecer',
  benefits: [
    { icon: 'linear-icon-earth', text: 'Mercado de bienestar en expansión en Bolivia y la región.' },
    { icon: 'linear-icon-increase', text: 'Plan de compensación con varias formas de ingreso.' },
    { icon: 'linear-icon-users', text: 'Red de apoyo y capacitación continua.' },
    { icon: 'linear-icon-cart', text: 'Catálogo claro: suplementos, cuidado personal y más.' },
    { icon: 'linear-icon-leaf', text: 'Productos naturales con respaldo de marca.' },
    { icon: 'linear-icon-user', text: 'Trabaja a tu ritmo como distribuidor independiente.' },
  ],
  ctaLabel: 'Afíliate como distribuidor independiente',
}

export const crearNegocioTransform = {
  eyebrow: 'La oportunidad de crecer inicia por compartir',
  title: 'Transformando vidas',
  body: 'En TBN Living creemos que el bienestar y el emprendimiento van juntos. Cuando compartes productos que mejoran la vida de las personas, construyes un negocio con propósito y resultados reales.',
  highlight: 'Crece con tu red, sin límites, con el respaldo de una comunidad que celebra cada logro.',
  images: {
    main: img('productos.png'),
    secondary: img('mosaic-4.png'),
    accent: img('mosaic-1.png'),
  },
}

export const crearNegocioGrowth = {
  title: 'Impulsamos tu desarrollo personal',
  cards: [
    {
      icon: 'linear-icon-earth',
      title: 'Alcance y visión',
      text: 'Conoce el mercado, define metas mensuales y usa materiales oficiales para comunicar con claridad.',
    },
    {
      icon: 'linear-icon-book',
      title: 'Formación continua',
      text: 'Webinars, guías y acompañamiento de líderes para dominar productos, pedidos y seguimiento.',
    },
    {
      icon: 'linear-icon-credit-card',
      title: 'Herramientas digitales',
      text: 'Panel de socio, catálogo visual y canales de contacto para operar tu negocio desde cualquier lugar.',
    },
  ],
}

export const crearNegocioEarn = {
  title: 'Aquí ganas',
  highlight: ['cuando le', 'pones ganas'],
  body: 'Combina consumo inteligente, recomendación honesta y liderazgo de equipo. TBN Living te da el plan; tú pones la constancia.',
  ctaLabel: 'Afíliate a TBN Living',
  images: {
    main: img('family-tbn.png'),
    orbit: [img('mosaic-3.jpeg'), img('mosaic-2.png')],
  },
}
