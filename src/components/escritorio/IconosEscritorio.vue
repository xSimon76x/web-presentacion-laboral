<script setup>
import IconSvg from '@/components/ui/IconSvg.vue'

// En escritorio se abre con doble clic (o Enter / Espacio); en el celular basta un toque.
const props = defineProps({
  apps: { type: Array, required: true },
  unToque: { type: Boolean, default: false },
})
const emit = defineEmits(['abrir'])

function alClic(id) {
  if (props.unToque) emit('abrir', id)
}
</script>

<template>
  <nav class="iconos" aria-label="Aplicaciones del escritorio">
    <button
      v-for="app in apps"
      :key="app.id"
      type="button"
      class="icono"
      :data-icono="app.id"
      @click="alClic(app.id)"
      @dblclick="emit('abrir', app.id)"
      @keydown.enter.prevent="emit('abrir', app.id)"
      @keydown.space.prevent="emit('abrir', app.id)"
    >
      <span class="icono__img" :style="{ '--c': app.color }"><IconSvg :path="app.icono" :size="30" /></span>
      <span class="icono__nombre">{{ app.titulo }}</span>
    </button>
  </nav>
</template>

<style scoped>
.iconos {
  position: absolute;
  top: 1rem;
  left: 1rem;
  z-index: 1;
  max-height: calc(100% - var(--dock-h) - 1rem);
  overflow-y: auto;
  display: grid;
  grid-auto-flow: row;
  gap: 0.6rem;
}

.icono {
  width: 92px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 0.25rem;
  border: 1px solid transparent;
  border-radius: 12px;
  background: none;
  color: var(--text);
  cursor: default;
}

.icono:hover {
  background: rgba(255, 255, 255, 0.06);
}

.icono:focus {
  outline: none;
}

.icono:focus-visible,
.icono:focus {
  background: rgba(139, 92, 246, 0.22);
  border-color: rgba(167, 139, 250, 0.55);
}

.icono__img {
  width: 54px;
  height: 54px;
  display: grid;
  place-items: center;
  border-radius: 15px;
  color: #fff;
  background: linear-gradient(145deg, color-mix(in srgb, var(--c) 70%, #fff), var(--c));
  box-shadow: 0 8px 20px color-mix(in srgb, var(--c) 45%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.4);
}

.icono__nombre {
  font-size: 0.78rem;
  font-weight: 500;
  text-align: center;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
}

@media (max-width: 767px) {
  .iconos {
    position: static;
    max-height: none;
    grid-template-columns: repeat(3, 1fr);
    justify-items: center;
    gap: 1.4rem 0.5rem;
    padding: 1.5rem 1rem;
  }

  .icono {
    cursor: pointer;
  }

  .icono__img {
    width: 62px;
    height: 62px;
    border-radius: 18px;
  }
}
</style>
