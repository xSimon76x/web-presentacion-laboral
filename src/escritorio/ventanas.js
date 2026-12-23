// Lógica pura del administrador de ventanas: cada función recibe el estado y devuelve uno nuevo.
// Las coordenadas son relativas al área del escritorio (entre la barra de menú y el dock).
export const TAM_MIN = { ancho: 320, alto: 240 }
export const PASO_CASCADA = 32
const VISIBLE_MIN = 80 // píxeles de la barra de título que siempre quedan a la vista
const ALTO_TITULO = 40

const limitar = (valor, min, max) => Math.min(max, Math.max(min, valor))

const cambiar = (estado, id, cambios) => ({
  ...estado,
  ventanas: estado.ventanas.map((v) => (v.id === id ? { ...v, ...cambios } : v)),
})

const existe = (estado, id) => estado.ventanas.some((v) => v.id === id)

export function crearEstado() {
  return { ventanas: [], zTop: 0 }
}

export function ventanaActiva(estado) {
  return estado.ventanas
    .filter((v) => !v.minimizada)
    .reduce((top, v) => (!top || v.z > top.z ? v : top), null)
}

export function enfocar(estado, id) {
  if (!existe(estado, id)) return estado
  const z = estado.zTop + 1
  return { ...cambiar(estado, id, { z, minimizada: false }), zTop: z }
}

export function abrir(estado, app, area) {
  if (existe(estado, app.id)) return enfocar(estado, app.id)
  const ancho = Math.min(app.ancho, area.ancho)
  const alto = Math.min(app.alto, area.alto)
  const desfase = (estado.ventanas.length % 5) * PASO_CASCADA
  const baseX = Math.round((area.ancho - ancho) / 2) - 2 * PASO_CASCADA
  const baseY = Math.round((area.alto - alto) / 2) - 2 * PASO_CASCADA
  const z = estado.zTop + 1
  const ventana = {
    id: app.id,
    x: limitar(baseX + desfase, 0, area.ancho - ancho),
    y: limitar(baseY + desfase, 0, area.alto - alto),
    ancho,
    alto,
    z,
    minimizada: false,
    maximizada: false,
  }
  return { ventanas: [...estado.ventanas, ventana], zTop: z }
}

export function cerrar(estado, id) {
  return { ...estado, ventanas: estado.ventanas.filter((v) => v.id !== id) }
}

export function minimizar(estado, id) {
  return cambiar(estado, id, { minimizada: true })
}

export function alternarMaximizar(estado, id) {
  if (!existe(estado, id)) return estado
  const enfocado = enfocar(estado, id)
  const v = enfocado.ventanas.find((x) => x.id === id)
  return cambiar(enfocado, id, { maximizada: !v.maximizada })
}

export function mover(estado, id, x, y, area) {
  const v = estado.ventanas.find((w) => w.id === id)
  if (!v) return estado
  return cambiar(estado, id, {
    x: Math.round(limitar(x, -(v.ancho - VISIBLE_MIN), area.ancho - VISIBLE_MIN)),
    y: Math.round(limitar(y, 0, area.alto - ALTO_TITULO)),
  })
}

export function redimensionar(estado, id, ancho, alto, area) {
  const v = estado.ventanas.find((w) => w.id === id)
  if (!v) return estado
  return cambiar(estado, id, {
    ancho: Math.round(limitar(ancho, TAM_MIN.ancho, Math.max(TAM_MIN.ancho, area.ancho - Math.max(0, v.x)))),
    alto: Math.round(limitar(alto, TAM_MIN.alto, Math.max(TAM_MIN.alto, area.alto - v.y))),
  })
}

// Cuando el área se achica (ventana del navegador o rotación), cada ventana vuelve a caber entera.
export function ajustarAlArea(estado, area) {
  if (!area.ancho || !area.alto) return estado
  return {
    ...estado,
    ventanas: estado.ventanas.map((v) => {
      const ancho = Math.min(v.ancho, area.ancho)
      const alto = Math.min(v.alto, area.alto)
      const x = limitar(v.x, 0, Math.max(0, area.ancho - ancho))
      const y = limitar(v.y, 0, Math.max(0, area.alto - alto))
      return ancho === v.ancho && alto === v.alto && x === v.x && y === v.y ? v : { ...v, ancho, alto, x, y }
    }),
  }
}
