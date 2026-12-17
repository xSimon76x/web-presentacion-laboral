import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const K_MIN = 0.35
const K_MAX = 2.5

export function usePanZoom(svgRef, tamano) {
  const k = ref(1)
  const tx = ref(0)
  const ty = ref(0)
  const tocado = ref(false)
  const punteros = new Map()
  let pan = null
  let pinch = null

  const transform = computed(() => `translate(${tx.value} ${ty.value}) scale(${k.value})`)
  const limitar = (v) => Math.min(K_MAX, Math.max(K_MIN, v))

  function recentrar() {
    const { ancho, alto } = tamano.value
    k.value = limitar(ancho < 700 ? Math.min(ancho / 560, alto / 900) : Math.min(ancho / 1100, alto / 820, 1.1))
    tx.value = ancho / 2
    ty.value = alto * (ancho < 700 ? 0.6 : 0.52)
    tocado.value = false
  }

  // Desplaza la vista (sin cambiar k) para dejar el punto del grafo en el centro del área no cubierta por el panel.
  function centrarEn(x, y) {
    const { ancho, alto } = tamano.value
    const area = ancho >= 900 ? [0, 0, ancho - 432, alto] : [0, 60, ancho, alto * 0.25]
    const sx = x * k.value + tx.value
    const sy = y * k.value + ty.value
    if (sx >= area[0] && sx <= area[2] && sy >= area[1] && sy <= area[3]) return
    tx.value += (area[0] + area[2]) / 2 - sx
    ty.value += (area[1] + area[3]) / 2 - sy
    tocado.value = false
  }

  function zoomEn(px, py, nuevaK) {
    const k2 = limitar(nuevaK)
    tx.value = px - ((px - tx.value) * k2) / k.value
    ty.value = py - ((py - ty.value) * k2) / k.value
    k.value = k2
  }

  function local(e) {
    const r = svgRef.value.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  function aGrafo(e) {
    const p = local(e)
    return { x: (p.x - tx.value) / k.value, y: (p.y - ty.value) / k.value }
  }

  function empezarPan(p) {
    pan = { x: p.x, y: p.y, tx: tx.value, ty: ty.value }
  }

  function onWheel(e) {
    e.preventDefault()
    tocado.value = true
    const p = local(e)
    zoomEn(p.x, p.y, k.value * Math.exp(-e.deltaY * 0.0015))
  }

  function onDown(e) {
    if (e.target.closest('[data-nodo]')) return
    if (e.pointerType === 'mouse' && e.button !== 0) return
    svgRef.value.setPointerCapture(e.pointerId)
    const p = local(e)
    punteros.set(e.pointerId, p)
    if (punteros.size === 1) empezarPan(p)
    if (punteros.size === 2) {
      const [a, b] = [...punteros.values()]
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, k: k.value }
      pan = null
    }
  }

  function onMove(e) {
    if (!punteros.has(e.pointerId)) return
    const p = local(e)
    punteros.set(e.pointerId, p)
    if (pinch && punteros.size === 2) {
      tocado.value = true
      const [a, b] = [...punteros.values()]
      zoomEn((a.x + b.x) / 2, (a.y + b.y) / 2, (pinch.k * Math.hypot(a.x - b.x, a.y - b.y)) / pinch.d)
    } else if (pan) {
      tocado.value = true
      tx.value = pan.tx + p.x - pan.x
      ty.value = pan.ty + p.y - pan.y
    }
  }

  function onUp(e) {
    punteros.delete(e.pointerId)
    if (punteros.size < 2) pinch = null
    if (punteros.size === 1) empezarPan([...punteros.values()][0])
    if (punteros.size === 0) pan = null
  }

  onMounted(() => {
    const s = svgRef.value
    s.addEventListener('wheel', onWheel, { passive: false })
    s.addEventListener('pointerdown', onDown)
    s.addEventListener('pointermove', onMove)
    s.addEventListener('pointerup', onUp)
    s.addEventListener('pointercancel', onUp)
  })

  onBeforeUnmount(() => {
    const s = svgRef.value
    if (!s) return
    s.removeEventListener('wheel', onWheel)
    s.removeEventListener('pointerdown', onDown)
    s.removeEventListener('pointermove', onMove)
    s.removeEventListener('pointerup', onUp)
    s.removeEventListener('pointercancel', onUp)
  })

  return { transform, recentrar, centrarEn, aGrafo, tocado }
}
