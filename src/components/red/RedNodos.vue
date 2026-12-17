<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import NodoRed from './NodoRed.vue'
import { useSimulacion } from '@/grafo/useSimulacion'
import { usePanZoom } from '@/grafo/usePanZoom'
import { idsVisibles, idsEnFoco, enlaceResaltado, tieneHijos } from '@/grafo/estado'
import { perfil } from '@/data/perfil'

const props = defineProps({
  grafo: { type: Object, required: true },
  expandida: { type: String, default: null },
  seleccion: { type: String, default: null },
})
const emit = defineEmits(['activar'])

const svg = ref(null)
const tamano = ref({ ancho: 1200, alto: 800 })
const { posiciones, actualizar, arrastrarInicio, arrastrar, arrastrarFin, setCompacto } = useSimulacion({
  grafo: props.grafo,
})
const { transform, recentrar, centrarEn, aGrafo, tocado } = usePanZoom(svg, tamano)

const estado = computed(() => ({ expandida: props.expandida, seleccion: props.seleccion }))
const visibles = computed(() => idsVisibles(props.grafo, estado.value))
const enFoco = computed(() => idsEnFoco(props.grafo, estado.value))

const nodosVisibles = computed(() =>
  props.grafo.nodos.filter((n) => visibles.value.has(n.id) && posiciones.value.has(n.id)),
)
const enlacesVisibles = computed(() =>
  props.grafo.enlaces.filter((e) => posiciones.value.has(e.desde) && posiciones.value.has(e.hasta)),
)

const pos = (id) => posiciones.value.get(id)
const atenuado = (id) => !!enFoco.value && !enFoco.value.has(id)
const enlaceAtenuado = (e) => !!enFoco.value && !(enFoco.value.has(e.desde) && enFoco.value.has(e.hasta))

watch(visibles, (v, antes) => {
  const igual = antes && v.size === antes.size && [...v].every((id) => antes.has(id))
  if (!igual) actualizar(v, props.seleccion)
})

// Al seleccionar un nodo, la vista lo desplaza fuera del área que cubre el panel.
watch(
  () => props.seleccion,
  (id) => {
    if (!id) return
    // Se espera a que la física acomode los nodos recién aparecidos antes de mover la vista.
    setTimeout(() => {
      const p = posiciones.value.get(id)
      if (p && props.seleccion === id) centrarEn(p.x, p.y)
    }, 450)
  },
)

// Arrastre de nodos: si el puntero casi no se movió, cuenta como clic.
let arrastre = null
let suprimirClick = false

function onNodoDown(e, id) {
  if (e.button !== 0 || arrastre) return
  suprimirClick = false
  e.currentTarget.setPointerCapture(e.pointerId)
  arrastre = { id, x: e.clientX, y: e.clientY, movido: false, pointerId: e.pointerId }
}

function onNodoMove(e) {
  if (!arrastre || e.pointerId !== arrastre.pointerId) return
  if (!arrastre.movido) {
    if (Math.hypot(e.clientX - arrastre.x, e.clientY - arrastre.y) < (e.pointerType === 'touch' ? 10 : 5)) return
    arrastre.movido = true
    arrastrarInicio(arrastre.id)
  }
  const p = aGrafo(e)
  arrastrar(arrastre.id, p.x, p.y)
}

function onNodoUp(e) {
  if (!arrastre || e.pointerId !== arrastre.pointerId) return
  if (arrastre.movido) {
    arrastrarFin(arrastre.id)
    // El click que el navegador emite justo después del arrastre no debe abrir el nodo.
    suprimirClick = true
    setTimeout(() => {
      suprimirClick = false
    }, 0)
  }
  arrastre = null
}

function onNodoCancel(e) {
  if (!arrastre || e.pointerId !== arrastre.pointerId) return
  if (arrastre.movido) arrastrarFin(arrastre.id)
  arrastre = null
}

function onNodoClick(id) {
  if (suprimirClick) {
    suprimirClick = false
    return
  }
  emit('activar', id)
}

function enfocar(id) {
  nextTick(() => svg.value?.querySelector(`[data-nodo="${CSS.escape(id)}"]`)?.focus())
}

let observador
let compactoActual = null
onMounted(() => {
  const medir = () => {
    const r = svg.value.getBoundingClientRect()
    tamano.value = { ancho: r.width, alto: r.height }
    const compacto = r.width < 700
    if (compacto !== compactoActual) {
      compactoActual = compacto
      setCompacto(compacto)
    }
    if (!tocado.value) recentrar()
  }
  medir()
  recentrar()
  observador = new ResizeObserver(medir)
  observador.observe(svg.value)
  actualizar(visibles.value)
})

onBeforeUnmount(() => observador?.disconnect())

defineExpose({ recentrar, enfocar })
</script>

<template>
  <svg
    ref="svg"
    class="red"
    role="group"
    aria-label="Red de conocimientos de Simón. Usa Tab para recorrer los nodos y Enter para abrirlos."
  >
    <defs>
      <linearGradient id="grad-centro" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#8b5cf6" />
        <stop offset="1" stop-color="#22d3ee" />
      </linearGradient>
      <clipPath id="recorte-foto"><circle r="45" /></clipPath>
    </defs>

    <g :transform="transform">
      <g class="enlaces">
        <line
          v-for="e in enlacesVisibles"
          :key="e.id"
          :x1="pos(e.desde).x"
          :y1="pos(e.desde).y"
          :x2="pos(e.hasta).x"
          :y2="pos(e.hasta).y"
          :class="[
            'enlace',
            `enlace--${e.tipo}`,
            { 'enlace--resaltado': enlaceResaltado(e, seleccion), 'enlace--atenuado': enlaceAtenuado(e) },
          ]"
        />
      </g>
      <g class="nodos">
        <NodoRed
          v-for="n in nodosVisibles"
          :key="n.id"
          :nodo="n"
          :x="pos(n.id).x"
          :y="pos(n.id).y"
          :foto="perfil.foto"
          :atenuado="atenuado(n.id)"
          :seleccionado="seleccion === n.id"
          :expandido="expandida === n.id"
          :expandible="n.tipo === 'seccion' && tieneHijos(grafo, n.id)"
          @activar="onNodoClick(n.id)"
          @pointerdown="onNodoDown($event, n.id)"
          @pointermove="onNodoMove"
          @pointerup="onNodoUp"
          @pointercancel="onNodoCancel"
        />
      </g>
    </g>
  </svg>
</template>

<style scoped>
.red {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: grab;
}

.red:active {
  cursor: grabbing;
}

.enlace {
  stroke: rgba(167, 139, 250, 0.35);
  stroke-width: 1.2;
  transition: opacity 0.3s;
}

.enlace--usa {
  stroke: rgba(244, 114, 182, 0.35);
  stroke-dasharray: 4 5;
}

.enlace--resaltado {
  stroke: #f472b6;
  stroke-width: 2.2;
  stroke-dasharray: none;
  filter: drop-shadow(0 0 4px #f472b6);
}

.enlace--atenuado {
  opacity: 0.15;
}
</style>
