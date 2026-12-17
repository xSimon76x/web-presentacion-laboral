<script setup>
import { mdiCrosshairsGps } from '@mdi/js'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'

defineProps({ mostrarRecentrar: { type: Boolean, default: true } })
const emit = defineEmits(['inicio', 'recentrar'])
</script>

<template>
  <header class="barra">
    <button class="barra__logo" type="button" aria-label="Volver al inicio de la red" @click="emit('inicio')">
      SB<span>.</span>
    </button>
    <div class="barra__acciones">
      <AppButton v-if="mostrarRecentrar" variant="secondary" class="barra__btn" @click="emit('recentrar')">
        <IconSvg :path="mdiCrosshairsGps" :size="18" /> <span class="barra__txt">Recentrar</span>
      </AppButton>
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
  background: linear-gradient(rgba(5, 3, 15, 0.85), rgba(5, 3, 15, 0));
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

@media (max-width: 520px) {
  .barra__txt {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
  }
}
</style>
