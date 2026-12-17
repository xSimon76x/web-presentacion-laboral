<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const emit = defineEmits(['terminado'])

const LINEAS = ['Iniciando escritorio…', 'Cargando proyectos…', 'Listo.']
const progreso = ref(0)
let intervalo
let espera
let terminado = false

function terminar(e) {
  // La tecla que salta el arranque no debe llegar a otros atajos (por ejemplo, Esc cerraría la ventana inicial).
  if (e?.key === 'Escape') e.preventDefault()
  if (terminado) return
  terminado = true
  clearInterval(intervalo)
  clearTimeout(espera)
  emit('terminado')
}

onMounted(() => {
  intervalo = setInterval(() => {
    progreso.value = Math.min(100, progreso.value + 5)
    if (progreso.value === 100) {
      clearInterval(intervalo)
      espera = setTimeout(() => terminar(), 300)
    }
  }, 90)
  window.addEventListener('keydown', terminar)
})

onBeforeUnmount(() => {
  clearInterval(intervalo)
  clearTimeout(espera)
  window.removeEventListener('keydown', terminar)
})
</script>

<template>
  <div class="arranque" aria-live="polite" @click="terminar">
    <p class="arranque__logo">SB<span>.</span></p>
    <div class="arranque__barra" aria-hidden="true">
      <div class="arranque__progreso" :style="{ width: `${progreso}%` }"></div>
    </div>
    <ul class="arranque__lineas" aria-hidden="true">
      <li v-for="(linea, i) in LINEAS" v-show="progreso >= i * 40" :key="linea">{{ linea }}</li>
    </ul>
    <p class="sr-only">Iniciando el escritorio. Presiona cualquier tecla para saltar.</p>
    <p class="arranque__saltar" aria-hidden="true">Haz clic o presiona una tecla para saltar</p>
  </div>
</template>

<style scoped>
.arranque {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  background: radial-gradient(circle at 50% 40%, #1a1040, #05030f 70%);
  cursor: pointer;
  animation: aparecer 0.4s ease;
}

.arranque__logo {
  font: 700 clamp(4rem, 12vw, 7rem) / 1 var(--font-title);
  letter-spacing: -0.04em;
  background: linear-gradient(135deg, #a78bfa, #22d3ee);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 0 24px rgba(139, 92, 246, 0.5));
}

.arranque__logo span {
  color: #22d3ee;
  -webkit-text-fill-color: #22d3ee;
}

.arranque__barra {
  width: min(280px, 70vw);
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.arranque__progreso {
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #8b5cf6, #22d3ee);
  transition: width 0.09s linear;
}

.arranque__lineas {
  min-height: 4.5em;
  font: 500 0.85rem / 1.5 ui-monospace, 'Cascadia Code', Consolas, monospace;
  color: var(--text-muted);
  text-align: center;
}

.arranque__saltar {
  position: absolute;
  bottom: 2rem;
  font-size: 0.75rem;
  color: rgba(165, 176, 214, 0.6);
}

@keyframes aparecer {
  from {
    opacity: 0;
  }
}
</style>
