export function formatEventDate(isoDate) {
  return new Intl.DateTimeFormat('es-BO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(isoDate + 'T12:00:00'))
}

export const virtualEvents = [
  {
    id: 'potencia-am',
    title: 'Potencia AM',
    banner: new URL('../assets/images/mosaic-2.png', import.meta.url).href,
    scheduleLabel: 'PROGRAMA SEMANAL',
    days: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
    time: '9:00 – 9:30 AM',
    timezone: 'CST',
    platform: 'Zoom',
    platformIcon: 'fa-video-camera',
    meetingLabel: 'Reunión Zoom',
    meetingUrl: 'https://zoom.us/',
    meetingHint: 'ID disponible al iniciar sesión',
    summary: 'Rutina matutina de energía, productividad y bienestar con la comunidad TBN.',
  },
  {
    id: 'natural-remedies',
    title: 'Natural Remedies',
    banner: new URL('../assets/images/mosaic-3.png', import.meta.url).href,
    scheduleLabel: 'PROGRAMA SEMANAL',
    days: ['Lunes', 'Miércoles'],
    time: '7:00 – 8:00 PM',
    timezone: 'CST',
    platform: 'Zoom',
    platformIcon: 'fa-video-camera',
    meetingLabel: 'Reunión Zoom',
    meetingUrl: 'https://zoom.us/',
    meetingHint: 'Enlace en tu panel de distribuidor',
    summary: 'Capacitación sobre remedios naturales, uso de productos y preguntas en vivo.',
  },
  {
    id: 'masterclass-youtube',
    title: 'Masterclass TBN Live',
    banner: new URL('../assets/images/productos.png', import.meta.url).href,
    scheduleLabel: 'TRANSMISIÓN EN VIVO',
    days: ['Sábado'],
    time: '11:00 AM – 12:30 PM',
    timezone: 'GMT-4',
    platform: 'YouTube Live',
    platformIcon: 'fa-youtube-play',
    meetingLabel: 'Canal YouTube TBN',
    meetingUrl: 'https://www.youtube.com/',
    meetingHint: 'Suscríbete para recibir notificación',
    summary: 'Lanzamientos, demostraciones y entrenamiento comercial en streaming abierto.',
  },
]

export const liveEvents = [
  {
    id: 'convencion-santa-cruz',
    title: 'Convención regional Santa Cruz',
    banner: new URL('../assets/images/family-tbn.png', import.meta.url).href,
    date: '2026-07-18',
    time: '09:00 – 18:00',
    venue: 'Centro de convenciones Equipetrol',
    address: 'Av. San Martín entre 2do y 3er anillo, Santa Cruz de la Sierra',
    city: 'Santa Cruz de la Sierra',
    capacity: 350,
    ticketPriceBs: 180,
    includes: ['Acceso general', 'Kit de bienvenida', 'Coffee break', 'Sesión de reconocimientos'],
    summary: 'Jornada presencial con capacitación, networking y experiencia de marca TBN Living.',
  },
  {
    id: 'meetup-cochabamba',
    title: 'Meetup de emprendedores TBN',
    banner: new URL('../assets/images/lider.png', import.meta.url).href,
    date: '2026-06-22',
    time: '17:00 – 20:00',
    venue: 'Salón ejecutivo Hotel Regina',
    address: 'Calle España esq. Colombia, Cochabamba',
    city: 'Cochabamba',
    capacity: 60,
    ticketPriceBs: 85,
    includes: ['Networking', 'Taller express de ventas', 'Reconocimientos'],
    summary: 'Encuentro cercano para nuevos distribuidores y líderes locales.',
  },
  {
    id: 'lanzamiento-la-paz',
    title: 'Lanzamiento de línea premium',
    banner: new URL('../assets/images/mosaic-4.png', import.meta.url).href,
    date: '2026-08-09',
    time: '16:00 – 21:00',
    venue: 'Hotel boutique Casa Grande',
    address: 'Calle 16 de Obrajes #2025, La Paz',
    city: 'La Paz',
    capacity: 120,
    ticketPriceBs: 120,
    includes: ['Demostración en vivo', 'Degustación', 'Sesión fotográfica'],
    summary: 'Presentación presencial de novedades con experiencia sensorial y venta en sala.',
  },
]

export function formatBs(value) {
  return new Intl.NumberFormat('es-BO', {
    style: 'currency',
    currency: 'BOB',
    minimumFractionDigits: 0,
  }).format(value)
}
