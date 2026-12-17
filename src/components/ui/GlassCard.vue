<script setup>
defineProps({
  as: { type: String, default: 'div' },
})
</script>

<template>
  <component :is="as" class="glass">
    <slot />
  </component>
</template>

<style scoped>
.glass {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
</style>
