<script setup>
const emit = defineEmits(['inicio'])
</script>

<template>
  <header class="barra">
    <button class="barra__logo" type="button" aria-label="Volver al escritorio" @click="emit('inicio')">
      SB<span>.</span>
    </button>
    <div class="barra__acciones">
      <slot />
    </div>
  </header>
</template>

<style scoped>
.barra {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  height: var(--bar-h);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.25rem;
  background: linear-gradient(rgba(5, 3, 15, 0.9), rgba(5, 3, 15, 0));
}

.barra__logo {
  background: none;
  border: 0;
  cursor: pointer;
  font: 700 1.5rem var(--font-title);
  color: var(--text);
}

.barra__logo span {
  color: var(--cyan);
}

.barra__acciones {
  display: flex;
  gap: 0.6rem;
}

.barra__acciones :deep(.btn) {
  padding: 0.55rem 1rem;
  font-size: 0.88rem;
  background: rgba(12, 9, 32, 0.6);
  backdrop-filter: blur(8px);
}
</style>
