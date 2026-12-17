// Arma el texto y el enlace de WhatsApp a partir de lo que la persona escribió en el formulario.
export function armarMensajeWhatsapp({ from_email = '', from_name = '', subject = '', message = '' }) {
  const nombre = from_name.trim()
  const correo = from_email.trim()
  const tema = subject.trim()
  const cuerpo = message.trim()

  if (!nombre && !correo && !tema && !cuerpo) {
    return 'Hola Simón, vi tu portafolio y me gustaría contactarte.'
  }

  const cabecera = [nombre ? `Hola Simón, soy ${nombre}.` : 'Hola Simón.']
  if (correo) cabecera.push(`Mi correo: ${correo}`)
  if (tema) cabecera.push(`Tema: ${tema}`)

  return cuerpo ? `${cabecera.join('\n')}\n\n${cuerpo}` : cabecera.join('\n')
}

export function armarEnlaceWhatsapp(numero, campos) {
  const digitos = numero.replace(/\D/g, '')
  return `https://wa.me/${digitos}?text=${encodeURIComponent(armarMensajeWhatsapp(campos))}`
}
