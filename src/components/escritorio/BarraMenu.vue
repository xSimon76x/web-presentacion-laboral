<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { mdiFormatListBulleted } from '@mdi/js'
import IconSvg from '@/components/ui/IconSvg.vue'

defineProps({ tituloActivo: { type: String, default: '' } })
const emit = defineEmits(['vista-simple'])

const ahora = ref(new Date())
let reloj

const fecha = (d) => new Intl.DateTimeFormat('es-CL', { weekday: 'short', day: 'numeric', month: 'short' }).format(d)
const hora = (d) => new Intl.DateTimeFormat('es-CL', { hour: '2-digit', minute: '2-digit' }).format(d)

onMounted(() => {
  reloj = setInterval(() => {
    ahora.value = new Date()
  }, 15000)
})
onBeforeUnmount(() => clearInterval(reloj))
</script>

<template>
  <header class="menu">
    <div class="menu__izq">
      <span class="menu__logo" aria-hidden="true">SB<span>.</span></span>
      <span class="menu__app">{{ tituloActivo || 'Escritorio' }}</span>
    </div>
    <div class="menu__der">
      <button type="button" class="menu__btn" @click="emit('vista-simple')">
        <IconSvg :path="mdiFormatListBulleted" :size="15" /> Vista simple
      </button>
      <time class="menu__hora" :datetime="ahora.toISOString()">
        <span class="menu__fecha">{{ fecha(ahora) }}</span> {{ hora(ahora) }}
      </time>
    </div>
  </header>
</template>

<style scoped>
.menu {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  height: var(--menu-h);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 0.9rem;
  font-size: 0.82rem;
  background: rgba(10, 7, 28, 0.55);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(18px) saturate(1.4);
}

.menu__izq,
.menu__der {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.menu__logo {
  font: 700 1rem var(--font-title);
}

.menu__logo span {
  color: var(--cyan);
}

.menu__app {
  font-weight: 600;
}

.menu__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.6rem;
  border-radius: 6px;
  border: 0;
  background: none;
  color: var(--text);
  font-size: 0.82rem;
  cursor: pointer;
}

.menu__btn:hover,
.menu__btn:focus-visible {
  background: rgba(255, 255, 255, 0.12);
}

.menu__hora {
  font-variant-numeric: tabular-nums;
  color: var(--text);
}

.menu__fecha {
  text-transform: capitalize;
}

@media (max-width: 520px) {
  .menu__fecha {
    display: none;
  }
}
</style>
