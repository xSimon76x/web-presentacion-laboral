<script setup>
import { computed, ref, watch, onMounted, nextTick } from 'vue'
import { mdiArrowLeft } from '@mdi/js'
import IconSvg from '@/components/ui/IconSvg.vue'

const props = defineProps({
  ventana: { type: Object, required: true },
  app: { type: Object, required: true },
  activa: { type: Boolean, default: false },
  movil: { type: Boolean, default: false },
  autoFoco: { type: Boolean, default: true },
})
const emit = defineEmits(['enfocar', 'cerrar', 'minimizar', 'maximizar', 'mover', 'redimensionar'])

const raiz = ref(null)
const tituloId = computed(() => `ventana-titulo-${props.app.id}`)

const estilo = computed(() => {
  const v = props.ventana
  if (props.movil || v.maximizada) return { zIndex: v.z }
  return { zIndex: v.z, left: `${v.x}px`, top: `${v.y}px`, width: `${v.ancho}px`, height: `${v.alto}px` }
})

// Al activarse, el foco pasa a la ventana (salvo que ya esté dentro de ella).
function tomarFoco() {
  if (!props.autoFoco) return
  nextTick(() => {
    if (raiz.value && !raiz.value.contains(document.activeElement)) raiz.value.focus({ preventScroll: true })
  })
}
onMounted(() => props.activa && tomarFoco())
watch(
  () => props.activa,
  (activa) => activa && tomarFoco(),
)

// Arrastre genérico con pointer capture: `alMover` recibe el desplazamiento desde el inicio.
function seguirPuntero(e, alMover) {
  const el = e.currentTarget
  const inicio = { x: e.clientX, y: e.clientY }
  el.setPointerCapture(e.pointerId)
  const mover = (ev) => alMover(ev.clientX - inicio.x, ev.clientY - inicio.y)
  const fin = () => {
    el.removeEventListener('pointermove', mover)
    el.removeEventListener('pointerup', fin)
    el.removeEventListener('pointercancel', fin)
  }
  el.addEventListener('pointermove', mover)
  el.addEventListener('pointerup', fin)
  el.addEventListener('pointercancel', fin)
}

function arrastrarTitulo(e) {
  if (props.movil || props.ventana.maximizada || e.button !== 0 || e.target.closest('button')) return
  const { x, y } = props.ventana
  seguirPuntero(e, (dx, dy) => emit('mover', x + dx, y + dy))
}

function arrastrarEsquina(e) {
  if (e.button !== 0) return
  emit('enfocar')
  const { ancho, alto } = props.ventana
  seguirPuntero(e, (dx, dy) => emit('redimensionar', ancho + dx, alto + dy))
}

function dobleClicTitulo(e) {
  if (!props.movil && !e.target.closest('button')) emit('maximizar')
}
</script>

<template>
  <section
    ref="raiz"
    :class="['ventana', { 'ventana--activa': activa, 'ventana--max': ventana.maximizada, 'ventana--movil': movil }]"
    :style="estilo"
    role="dialog"
    :aria-labelledby="tituloId"
    tabindex="-1"
    @pointerdown="emit('enfocar')"
  >
    <header class="ventana__titulo" @pointerdown="arrastrarTitulo" @dblclick="dobleClicTitulo">
      <button v-if="movil" type="button" class="ventana__volver" @click="emit('cerrar')">
        <IconSvg :path="mdiArrowLeft" :size="18" /> Volver
      </button>
      <div v-else class="ventana__semaforo">
        <button type="button" class="semaforo semaforo--cerrar" :aria-label="`Cerrar ${app.titulo}`" @click="emit('cerrar')"></button>
        <button type="button" class="semaforo semaforo--min" :aria-label="`Minimizar ${app.titulo}`" @click="emit('minimizar')"></button>
        <button
          type="button"
          class="semaforo semaforo--max"
          :aria-label="ventana.maximizada ? `Restaurar ${app.titulo}` : `Maximizar ${app.titulo}`"
          @click="emit('maximizar')"
        ></button>
      </div>
      <h2 :id="tituloId" class="ventana__nombre">
        <span class="ventana__icono" :style="{ '--c': app.color }"><IconSvg :path="app.icono" :size="13" /></span>
        {{ app.titulo }}
      </h2>
    </header>
    <div class="ventana__cuerpo">
      <slot />
    </div>
    <div
      v-if="!movil && !ventana.maximizada"
      class="ventana__esquina"
      aria-hidden="true"
      @pointerdown.stop="arrastrarEsquina"
    ></div>
  </section>
</template>

<style scoped>
.ventana {
  position: absolute;
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  background: rgba(18, 13, 44, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(22px) saturate(1.4);
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.45);
  overflow: hidden;
  animation: abrir 0.22s ease-out;
}

.ventana:focus {
  outline: none;
}

.ventana:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: -2px;
}

.ventana--activa {
  border-color: rgba(167, 139, 250, 0.45);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(139, 92, 246, 0.15);
}

.ventana--max {
  inset: 0;
  border-radius: 0;
}

.ventana__titulo {
  position: relative;
  flex: none;
  height: 40px;
  display: flex;
  align-items: center;
  padding: 0 0.85rem;
  background: rgba(255, 255, 255, 0.04);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  cursor: grab;
  user-select: none;
  touch-action: none;
}

.ventana--max .ventana__titulo {
  cursor: default;
}

.ventana__semaforo {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 0.45rem;
}

.semaforo {
  position: relative;
  width: 13px;
  height: 13px;
  padding: 0;
  border-radius: 50%;
  border: 0;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.25);
}

.ventana--activa .semaforo--cerrar,
.ventana__semaforo:hover .semaforo--cerrar {
  background: #ff5f57;
}

.ventana--activa .semaforo--min,
.ventana__semaforo:hover .semaforo--min {
  background: #febc2e;
}

.ventana--activa .semaforo--max,
.ventana__semaforo:hover .semaforo--max {
  background: #28c840;
}

/* Área táctil de 24 px alrededor del punto de 13 px */
.semaforo::after {
  content: '';
  position: absolute;
  inset: -6px -3px;
}

.semaforo:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}

.ventana__nombre {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  font: 600 0.85rem var(--font-body);
  color: var(--text-muted);
  pointer-events: none;
}

.ventana--activa .ventana__nombre {
  color: var(--text);
}

.ventana__icono {
  width: 20px;
  height: 20px;
  display: grid;
  place-items: center;
  border-radius: 6px;
  color: #fff;
  background: var(--c);
}

.ventana__cuerpo {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 1.25rem 1.4rem 1.5rem;
}

.ventana__esquina {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 18px;
  height: 18px;
  cursor: nwse-resize;
  touch-action: none;
  background: linear-gradient(135deg, transparent 50%, rgba(255, 255, 255, 0.25) 50%, transparent 62%, transparent 70%, rgba(255, 255, 255, 0.25) 70%, transparent 82%);
}

.ventana__volver {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  border: 0;
  background: none;
  color: var(--cyan);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
}

.ventana--movil {
  position: fixed;
  inset: var(--menu-h) 0 0 0;
  border-radius: 0;
  border: 0;
  background: rgba(14, 10, 36, 0.94);
  animation-name: subir;
}

.ventana--movil .ventana__titulo {
  cursor: default;
  height: 48px;
}

@keyframes abrir {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
}

@keyframes subir {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
}
</style>
