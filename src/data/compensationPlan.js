/** Bonos del plan — textos orientados al distribuidor (sin jerga de backend) */
export const compensationBonuses = [
  {
    key: 'binario',
    side: 'left',
    image: new URL('../assets/images/bono-binario.png', import.meta.url).href,
    imageAlt: 'Red de equipo y volumen binario',
    icon: 'linear-icon-network',
    tag: 'Pago semanal',
    title: 'Bono binario o de equipo',
    summary:
      'Premia el crecimiento equilibrado de tu red en dos piernas. Se usa el volumen de la pierna que menos crece en el periodo.',
    bullets: [
      '21% sobre el PV emparejado de la pierna débil al cierre del periodo.',
      'El sistema puede calcular día a día y consolidar el pago que ves en comisiones de forma semanal.',
      'Existe un tope semanal en bolivianos (según tipo de cambio configurado).',
    ],
    example: {
      title: 'Ejemplo sencillo (un día)',
      lines: [
        'Pierna izquierda efectiva: 60 PV · Pierna derecha: 70 PV',
        'Pierna débil = 60 PV → bono del día ≈ 60 × 21% = 12,6 PV',
        'En bolivianos (1 PV = 7 Bs): ≈ 88,20 Bs acumulados para esa semana',
      ],
      note: 'En tu panel, algunos días pueden mostrar 0 en binario aunque el motor diario sí trabajó; el abono visible suele ser el evento semanal.',
    },
  },
  {
    key: 'inicio-rapido',
    side: 'right',
    image: new URL('../assets/images/bono-inicio.png', import.meta.url).href,
    imageAlt: 'Activación de nuevos distribuidores',
    icon: 'linear-icon-star',
    tag: 'Al activar un directo',
    title: 'Bono de inicio rápido',
    summary:
      'Incentivo inmediato cuando un patrocinado directo compra su paquete de activación en su primer pedido completado.',
    bullets: [
      '21% en tu línea 1 (el directo que activó).',
      '15% en línea 2 y 6% en línea 3, sobre la base comisionable del pedido.',
      'Se acredita en la inscripción con paquete, no en recompras posteriores.',
    ],
    example: {
      title: '¿Cuándo lo recibes?',
      lines: [
        'Tu directo completa su primer pedido con paquete de activación.',
        'El sistema reparte los porcentajes según la profundidad de patrocinio.',
      ],
    },
  },
  {
    key: 'venta-directa',
    side: 'left',
    image: new URL('../assets/images/venta-directa.png', import.meta.url).href,
    imageAlt: 'Venta directa de productos',
    icon: 'linear-icon-cart',
    tag: 'Cliente preferente',
    title: 'Bono venta directa',
    summary:
      'Ganas cuando un cliente preferente compra a precio público y tú eres su patrocinador. La red no continúa repartiendo ese pedido.',
    bullets: [
      'Aplica a pedidos de clientes preferentes (venta al consumidor).',
      'Por cada producto: si pagó más que el precio socio, la diferencia × cantidad es tuya.',
      'Ideal para monetizar ventas personales sin depender solo del volumen de equipo.',
    ],
    example: {
      title: 'Idea clave',
      lines: [
        'Margen entre precio de mostrador y precio socio, multiplicado por las unidades vendidas.',
      ],
    },
  },
  {
    key: 'residual',
    side: 'right',
    image: new URL('../assets/images/bono-residual.png', import.meta.url).href,
    imageAlt: 'Consumo recurrente y comisiones residuales',
    icon: 'linear-icon-pulse',
    tag: 'Desde el 2.º pedido',
    title: 'Bono residual',
    summary:
      'Comisión recurrente cuando tu organización repite compras. Empieza a partir del segundo pedido completado del mismo comprador.',
    bullets: [
      'Toma el PV comisionable del pedido y recorre generaciones de patrocinio.',
      'El porcentaje depende de tu rango efectivo y la matriz de residual.',
      'Construye ingresos sostenibles con consumo repetido de tu red.',
    ],
    example: {
      title: 'Ejemplo ilustrativo',
      lines: [
        'Pedido con 100 PV comisionables; en generación 1 aplicas 5% → 5 PV',
        '5 PV × 7 Bs/PV ≈ 35 Bs de comisión residual',
      ],
    },
  },
  {
    key: 'liderazgo',
    side: 'left',
    image: new URL('../assets/images/bono-liderazgo.png', import.meta.url).href,
    imageAlt: 'Liderazgo y reconocimiento por rangos',
    icon: 'linear-icon-trophy2',
    tag: 'Cierre mensual',
    title: 'Bono de liderazgo',
    summary:
      'Reconoce a quienes sostienen volumen de equipo y rango de forma constante. Se liquida con el cierre mensual.',
    bullets: [
      'Considera PV del mes propio + PV del mes de tus directos (sin preferentes).',
      'Requiere racha de meses consecutivos en el mismo rango.',
      'Porcentaje de liderazgo según tu nivel y metas de PV de equipo.',
    ],
    example: {
      title: 'Ejemplo numérico',
      lines: [
        'PV de equipo requerido: 3.600 · Tasa de liderazgo: 10%',
        '3.600 × 10% = 360 PV → 360 × 7 Bs ≈ 2.520 Bs de bono',
      ],
    },
  },
]

export const planIntro = {
  lead:
    'Cinco formas de ganar que se complementan: ventas propias, activación de directos, volumen de equipo, consumo repetido y liderazgo mensual. Aquí lo explicamos en lenguaje claro.',
}
