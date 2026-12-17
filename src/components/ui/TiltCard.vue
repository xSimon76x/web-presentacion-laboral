<script setup>
import { ref } from 'vue'
import { useTilt } from '@/composables/useTilt'

const el = ref(null)
useTilt(el, { max: 10 })
</script>

<template>
  <div ref="el" class="tilt">
    <div class="tilt__border" aria-hidden="true"></div>
    <div class="tilt__inner">
      <slot />
    </div>
  </div>
</template>

<style scoped>
@property --angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

.tilt {
  position: relative;
  height: 100%;
  border-radius: var(--radius);
  transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform 0.15s ease-out;
}

.tilt__border {
  position: absolute;
  inset: -1px;
  border-radius: calc(var(--radius) + 1px);
  background: conic-gradient(from var(--angle), var(--violet), var(--cyan), var(--pink), var(--violet));
  opacity: 0;
  transition: opacity 0.3s;
  animation: spin-border 4s linear infinite;
  animation-play-state: paused;
}

.tilt:hover .tilt__border,
.tilt:focus-within .tilt__border {
  opacity: 1;
  animation-play-state: running;
}

.tilt__inner {
  position: relative;
  height: 100%;
  border-radius: var(--radius);
  background: #0d1328;
  border: 1px solid var(--glass-border);
  overflow: hidden;
}

@keyframes spin-border {
  to {
    --angle: 360deg;
  }
}
</style>
