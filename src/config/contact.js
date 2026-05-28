/** Contacto oficial TBN Living (WhatsApp Bolivia) */
export const TBN_WHATSAPP_E164 = '59167024326'

export const TBN_WHATSAPP_DISPLAY = '+591 67024326'

export const TBN_WHATSAPP_DEFAULT_MESSAGE =
  'Hola, vengo desde la web de TBN Living y me gustaría recibir una consulta.'

/** Enlace wa.me con mensaje precargado para consultas */
export function buildWhatsAppUrl(message = TBN_WHATSAPP_DEFAULT_MESSAGE) {
  const text = encodeURIComponent(message)
  return `https://wa.me/${TBN_WHATSAPP_E164}?text=${text}`
}
