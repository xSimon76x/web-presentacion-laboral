import { shallowRef, onBeforeUnmount } from 'vue'
import { forceSimulation, forceLink, forceManyBody, forceCollide, forceX, forceY } from 'd3-force'
import { prefersReducedMotion } from '@/composables/useReducedMotion'
import { medidasNodo } from './medidas'

const RADIO_SECCIONES = 210

export function useSimulacion({ grafo }) {
  const posiciones = shallowRef(new Map())
  const reducido = prefersReducedMotion()
  const simNodos = new Map()
  const inicio = performance.now()
  let nodosFlotar = []

  function flotar() {
    if (reducido) return
    const t = (performance.now() - inicio) / 1000
    for (const n of nodosFlotar) {
      if (n.fx != null) continue
      n.vx += Math.sin(t * n.vel + n.fase) * 0.03
      n.vy += Math.cos(t * n.vel * 0.9 + n.fase) * 0.03
    }
  }
  flotar.initialize = (ns) => {
    nodosFlotar = ns
  }

  const distancia = (l) => (l.tipo === 'usa' ? 170 : l.desdeCentro ? RADIO_SECCIONES : 125)
  const fuerza = (l) => (l.tipo === 'usa' ? 0.12 : 0.8)

  const sim = forceSimulation([])
    .velocityDecay(0.35)
    .force('enlace', forceLink([]).id((d) => d.id).distance(distancia).strength(fuerza))
    .force('carga', forceManyBody().strength((d) => (d.id === 'centro' ? -900 : -380)).distanceMax(650))
    .force('colision', forceCollide((d) => medidasNodo(grafo.porId.get(d.id)).radio + 6).iterations(2))
    .force('x', forceX(0).strength(0.04))
    .force('y', forceY(0).strength(0.05))
    .force('flotar', flotar)
    .on('tick', publicar)
    .stop()

  function publicar() {
    const m = new Map()
    for (const n of sim.nodes()) m.set(n.id, { x: n.x, y: n.y })
    posiciones.value = m
  }

  function posicionInicial(nodo, origen) {
    if (nodo.id === 'centro') return { x: 0, y: 0 }
    if (nodo.tipo === 'seccion') {
      if (!reducido) return { x: (Math.random() - 0.5) * 10, y: (Math.random() - 0.5) * 10 }
      const secciones = grafo.nodos.filter((n) => n.tipo === 'seccion')
      const ang = (secciones.indexOf(nodo) / secciones.length) * Math.PI * 2 - Math.PI / 2
      return { x: Math.cos(ang) * RADIO_SECCIONES, y: Math.sin(ang) * RADIO_SECCIONES }
    }
    const base = simNodos.get(nodo.padre) ?? simNodos.get(origen) ?? { x: 0, y: 0 }
    return { x: base.x + (Math.random() - 0.5) * 40, y: base.y + (Math.random() - 0.5) * 40 }
  }

  function actualizar(visibles, origen = null) {
    for (const id of visibles) {
      if (simNodos.has(id)) continue
      const nodo = grafo.porId.get(id)
      if (!nodo) continue
      const p = posicionInicial(nodo, origen)
      const simNodo = { id, x: p.x, y: p.y, fase: Math.random() * Math.PI * 2, vel: 0.4 + Math.random() * 0.5 }
      if (id === 'centro') Object.assign(simNodo, { fx: 0, fy: 0 })
      simNodos.set(id, simNodo)
    }
    for (const id of [...simNodos.keys()]) if (!visibles.has(id)) simNodos.delete(id)

    const enlaces = grafo.enlaces
      .filter((e) => simNodos.has(e.desde) && simNodos.has(e.hasta))
      .map((e) => ({ source: e.desde, target: e.hasta, tipo: e.tipo, desdeCentro: e.desde === 'centro' }))

    sim.nodes([...simNodos.values()])
    sim.force('enlace').links(enlaces)

    if (reducido) {
      sim.alpha(1)
      for (let i = 0; i < 300; i += 1) sim.tick()
      publicar()
    } else {
      sim.alpha(0.7).alphaTarget(0.02).restart()
    }
  }

  function arrastrarInicio(id) {
    const n = simNodos.get(id)
    if (!n || id === 'centro') return
    n.fx = n.x
    n.fy = n.y
    if (!reducido) sim.alphaTarget(0.25).restart()
  }

  function arrastrar(id, x, y) {
    const n = simNodos.get(id)
    if (!n || id === 'centro') return
    n.fx = x
    n.fy = y
    if (reducido) {
      n.x = x
      n.y = y
      publicar()
    }
  }

  function arrastrarFin(id) {
    const n = simNodos.get(id)
    if (!n || id === 'centro') return
    n.fx = null
    n.fy = null
    if (!reducido) sim.alphaTarget(0.02)
  }

  // En pantallas angostas la red se estira en vertical.
  function setCompacto(compacto) {
    sim.force('x').strength(compacto ? 0.14 : 0.04)
    sim.force('y').strength(compacto ? 0.02 : 0.05)
    if (!reducido) sim.alpha(0.5).restart()
  }

  onBeforeUnmount(() => sim.stop())

  return { posiciones, actualizar, arrastrarInicio, arrastrar, arrastrarFin, setCompacto }
}
