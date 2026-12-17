<script setup>
import AuroraBackground from '@/components/ui/AuroraBackground.vue'
</script>

<template>
  <div class="fondo" aria-hidden="true"><AuroraBackground /></div>
  <main class="app app--red"></main>
</template>

<style scoped>
.fondo {
  position: fixed;
  inset: 0;
  z-index: 0;
}

.app {
  position: relative;
  z-index: 1;
}

.app--red {
  position: fixed;
  inset: 0;
  overflow: hidden;
}
</style>
