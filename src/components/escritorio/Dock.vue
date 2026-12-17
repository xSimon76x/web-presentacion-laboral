<script setup>
import IconSvg from '@/components/ui/IconSvg.vue'

defineProps({
  apps: { type: Array, required: true },
  abiertas: { type: Array, default: () => [] },
})
const emit = defineEmits(['pulsar'])
</script>

<template>
  <nav class="dock" aria-label="Dock">
    <ul class="dock__lista">
      <li v-for="app in apps" :key="app.id" class="dock__item">
        <button
          type="button"
          class="dock__btn"
          :data-dock="app.id"
          :aria-label="abiertas.includes(app.id) ? `${app.titulo} (abierta)` : app.titulo"
          @click="emit('pulsar', app.id)"
        >
          <span class="dock__icono" :style="{ '--c': app.color }"><IconSvg :path="app.icono" :size="26" /></span>
          <span class="dock__nombre" aria-hidden="true">{{ app.titulo }}</span>
        </button>
        <span v-if="abiertas.includes(app.id)" class="dock__punto" aria-hidden="true"></span>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.dock {
  position: fixed;
  left: 50%;
  bottom: 10px;
  z-index: 40;
  transform: translateX(-50%);
}

.dock__lista {
  display: flex;
  align-items: flex-end;
  gap: 0.45rem;
  padding: 0.5rem 0.65rem 0.6rem;
  border-radius: 22px;
  background: rgba(20, 14, 48, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(20px) saturate(1.5);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.45);
}

.dock__item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.dock__btn {
  position: relative;
  border: 0;
  padding: 0;
  background: none;
  cursor: pointer;
  border-radius: 14px;
}

.dock__icono {
  width: 50px;
  height: 50px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  color: #fff;
  background: linear-gradient(145deg, color-mix(in srgb, var(--c) 70%, #fff), var(--c));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.4);
  transform-origin: bottom center;
  transition: transform 0.18s ease;
}

.dock__btn:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: 3px;
}

.dock__nombre {
  position: absolute;
  bottom: calc(100% + 18px);
  left: 50%;
  transform: translateX(-50%);
  padding: 0.25rem 0.6rem;
  border-radius: 8px;
  background: rgba(10, 7, 28, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 0.75rem;
  white-space: nowrap;
  color: var(--text);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s;
}

.dock__btn:hover .dock__nombre,
.dock__btn:focus-visible .dock__nombre {
  opacity: 1;
}

@media (hover: hover) {
  .dock__btn:hover .dock__icono {
    transform: scale(1.35) translateY(-6px);
  }

  .dock__item:has(+ .dock__item .dock__btn:hover) .dock__icono,
  .dock__item:hover + .dock__item .dock__icono {
    transform: scale(1.15) translateY(-2px);
  }
}

.dock__punto {
  position: absolute;
  bottom: -6px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #e0e7ff;
  box-shadow: 0 0 6px #a5b4fc;
}

@media (max-width: 767px) {
  .dock {
    display: none;
  }
}
</style>
