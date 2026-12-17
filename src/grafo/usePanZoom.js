import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const K_MIN = 0.35
const K_MAX = 2.5

export function usePanZoom(svgRef, tamano) {
  const k = ref(1)
  const tx = ref(0)
  const ty = ref(0)
  const punteros = new Map()
  let pan = null
  let pinch = null

  const transform = computed(() => `translate(${tx.value} ${ty.value}) scale(${k.value})`)
  const limitar = (v) => Math.min(K_MAX, Math.max(K_MIN, v))

  function recentrar() {
    const { ancho, alto } = tamano.value
    k.value = limitar(Math.min(ancho / 1100, alto / 820, 1.1))
    tx.value = ancho / 2
    ty.value = alto * (ancho < 700 ? 0.6 : 0.52)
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
    const p = local(e)
    zoomEn(p.x, p.y, k.value * Math.exp(-e.deltaY * 0.0015))
  }

  function onDown(e) {
    if (e.target.closest('[data-nodo]')) return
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
      const [a, b] = [...punteros.values()]
      zoomEn((a.x + b.x) / 2, (a.y + b.y) / 2, (pinch.k * Math.hypot(a.x - b.x, a.y - b.y)) / pinch.d)
    } else if (pan) {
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

  return { transform, recentrar, aGrafo }
}
