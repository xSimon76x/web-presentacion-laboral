<script setup>
defineProps({
  path: { type: String, required: true },
  size: { type: [Number, String], default: 22 },
})
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" aria-hidden="true" focusable="false" class="icon">
    <path :d="path" fill="currentColor" />
  </svg>
</template>

<style scoped>
.icon {
  display: inline-block;
  vertical-align: middle;
  flex: none;
}
</style>
