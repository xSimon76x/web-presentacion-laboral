const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validarContacto({ from_email = '', from_name = '', subject = '', message = '' }) {
  const errores = {}
  const correo = from_email.trim()
  if (!correo) errores.from_email = 'Ingresa tu correo'
  else if (!EMAIL_RE.test(correo)) errores.from_email = 'El correo no es válido'
  if (!from_name.trim()) errores.from_name = 'Ingresa tu nombre'
  if (!subject.trim()) errores.subject = 'Ingresa un tema'
  if (!message.trim()) errores.message = 'Escribe un mensaje'
  return errores
}
