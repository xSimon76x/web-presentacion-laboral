export const MAX_ETIQUETA = 24

export function etiquetaCorta(texto) {
  return texto.length > MAX_ETIQUETA ? `${texto.slice(0, MAX_ETIQUETA - 1)}…` : texto
}

// Tamaño aproximado del nodo (píldora) según su texto; el radio se usa para evitar choques.
export function medidasNodo(nodo) {
  if (nodo.tipo === 'centro') return { ancho: 96, alto: 96, radio: 64 }
  const esSeccion = nodo.tipo === 'seccion'
  const alto = esSeccion ? 40 : 32
  const porCaracter = esSeccion ? 8.6 : 7.4
  const extra = nodo.tipo === 'tecnologia' ? 52 : 32
  const ancho = Math.round(etiquetaCorta(nodo.etiqueta).length * porCaracter + extra)
  return { ancho, alto, radio: Math.max(alto, Math.round(ancho * 0.42)) }
}
