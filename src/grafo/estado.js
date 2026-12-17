// Reglas puras: qué nodos se ven, cuáles se atenúan y qué pasa al activar uno.
export function hijosDe(grafo, id) {
  return grafo.nodos.filter((n) => n.padre === id)
}

export function tieneHijos(grafo, id) {
  return grafo.nodos.some((n) => n.padre === id)
}

export function conectadosPorUso(grafo, id) {
  const ids = new Set()
  for (const e of grafo.enlaces) {
    if (e.tipo !== 'usa') continue
    if (e.desde === id) ids.add(e.hasta)
    if (e.hasta === id) ids.add(e.desde)
  }
  return ids
}

export function idsVisibles(grafo, { expandida = null, seleccion = null } = {}) {
  const ids = new Set(grafo.nodos.filter((n) => n.tipo === 'centro' || n.tipo === 'seccion').map((n) => n.id))
  if (expandida) hijosDe(grafo, expandida).forEach((n) => ids.add(n.id))
  if (seleccion && grafo.porId.has(seleccion)) {
    ids.add(seleccion)
    conectadosPorUso(grafo, seleccion).forEach((id) => ids.add(id))
  }
  return ids
}

export function idsEnFoco(grafo, { expandida = null, seleccion = null } = {}) {
  if (!expandida && !seleccion) return null
  const ids = new Set(['centro'])
  if (expandida) {
    ids.add(expandida)
    hijosDe(grafo, expandida).forEach((n) => ids.add(n.id))
  }
  if (seleccion) {
    ids.add(seleccion)
    conectadosPorUso(grafo, seleccion).forEach((id) => ids.add(id))
  }
  return ids
}

export function enlaceResaltado(enlace, seleccion) {
  return enlace.tipo === 'usa' && !!seleccion && (enlace.desde === seleccion || enlace.hasta === seleccion)
}

export function alActivar(grafo, estado, id) {
  const nodo = grafo.porId.get(id)
  if (!nodo) return estado
  if (nodo.tipo === 'seccion' && tieneHijos(grafo, id)) {
    return { expandida: estado.expandida === id ? null : id, seleccion: null }
  }
  if (nodo.tipo === 'centro' || nodo.tipo === 'seccion') {
    return { expandida: null, seleccion: id }
  }
  return { expandida: nodo.padre ?? estado.expandida, seleccion: id }
}

export function alEscape(estado) {
  if (estado.seleccion) return { expandida: estado.expandida, seleccion: null }
  if (estado.expandida) return { expandida: null, seleccion: null }
  return estado
}
