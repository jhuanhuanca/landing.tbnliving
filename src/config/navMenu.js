/** Menú principal + subenlaces (ruta = vista dedicada por submódulo) */
export const navMain = [
  { label: 'Inicio', to: '/', exact: true },
  {
    label: 'Productos',
    children: [
      { label: 'Todos los productos', to: '/productos' },
      { label: 'Cuidado personal', to: '/productos/cuidado-personal' },
      { label: 'Suplementos alimenticios', to: '/productos/suplementos' },
    ],
  },
  {
    label: 'Descubre',
    children: [
      { label: 'Nuestra historia', to: '/descubre/historia' },
      { label: 'Eventos virtuales', to: '/descubre/eventos-virtuales' },
      { label: 'Eventos en vivo', to: '/descubre/eventos-vivo' },
      { label: 'Cuidar mi bienestar', to: '/descubre/bienestar' },
      { label: 'Plan de compensación', to: '/descubre/plan' },
      { label: 'Paquetes', to: '/descubre/paquetes' },
      { label: 'Contactos', to: '/descubre/contacto' },
    ],
  },
  {
    label: 'Afíliate',
    children: [
      { label: 'Cómo crear tu negocio', to: '/afiliate/crear-negocio' },
      { label: 'Jóvenes emprendedores', to: '/afiliate/jovenes-emprendedores' },
      { label: 'Testimonios de distribuidores', to: '/afiliate/testimonios' },
    ],
  },
  { label: 'Iniciar sesión', auth: 'signin' },
  { label: 'Regístrate', auth: 'signup' },
]
