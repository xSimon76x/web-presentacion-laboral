<script setup>
import { computed, ref, watch, onMounted, nextTick } from 'vue'
import { mdiArrowLeft, mdiWindowMinimize, mdiWindowMaximize, mdiWindowRestore, mdiWindowClose } from '@mdi/js'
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
      <h2 :id="tituloId" class="ventana__nombre">
        <span class="ventana__icono" :style="{ '--c': app.color }"><IconSvg :path="app.icono" :size="13" /></span>
        {{ app.titulo }}
      </h2>
      <!-- Controles como en Windows: a la derecha, en orden minimizar, maximizar y cerrar -->
      <div v-if="!movil" class="ventana__controles">
        <button type="button" class="control" :aria-label="`Minimizar ${app.titulo}`" title="Minimizar" @click="emit('minimizar')">
          <IconSvg :path="mdiWindowMinimize" :size="16" />
        </button>
        <button
          type="button"
          class="control"
          :aria-label="ventana.maximizada ? `Restaurar ${app.titulo}` : `Maximizar ${app.titulo}`"
          :title="ventana.maximizada ? 'Restaurar' : 'Maximizar'"
          @click="emit('maximizar')"
        >
          <IconSvg :path="ventana.maximizada ? mdiWindowRestore : mdiWindowMaximize" :size="16" />
        </button>
        <button type="button" class="control control--cerrar" :aria-label="`Cerrar ${app.titulo}`" title="Cerrar" @click="emit('cerrar')">
          <IconSvg :path="mdiWindowClose" :size="16" />
        </button>
      </div>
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
  padding-left: 0.85rem;
  background: rgba(255, 255, 255, 0.04);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  cursor: default;
  user-select: none;
  touch-action: none;
}

.ventana__controles {
  align-self: stretch;
  display: flex;
  margin-left: auto;
}

.control {
  width: 46px;
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--text-muted);
  cursor: default;
  transition: background 0.12s, color 0.12s;
}

.ventana--activa .control {
  color: var(--text);
}

.control:hover {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
}

.ventana .control--cerrar:hover {
  background: #c42b1c;
  color: #fff;
}

.control:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: -3px;
}

.ventana__nombre {
  display: flex;
  align-items: center;
  gap: 0.5rem;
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
  height: 48px;
}

.ventana--movil .ventana__nombre {
  position: absolute;
  inset: 0;
  justify-content: center;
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
