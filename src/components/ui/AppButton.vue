<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion, hasFinePointer } from '@/composables/useReducedMotion'

const props = defineProps({
  href: { type: String, default: '' },
  variant: { type: String, default: 'primary' },
  magnetic: { type: Boolean, default: false },
  external: { type: Boolean, default: false },
  type: { type: String, default: 'button' },
  disabled: { type: Boolean, default: false },
})

const el = ref(null)

const move = (e) => {
  const r = el.value.getBoundingClientRect()
  const x = (e.clientX - r.left - r.width / 2) * 0.25
  const y = (e.clientY - r.top - r.height / 2) * 0.35
  el.value.style.transform = `translate(${x}px, ${y}px)`
}

const leave = () => {
  el.value.style.transform = ''
}

onMounted(() => {
  if (!props.magnetic || prefersReducedMotion() || !hasFinePointer()) return
  el.value.addEventListener('pointermove', move)
  el.value.addEventListener('pointerleave', leave)
})

onBeforeUnmount(() => {
  el.value?.removeEventListener('pointermove', move)
  el.value?.removeEventListener('pointerleave', leave)
})
</script>

<template>
  <a
    v-if="href"
    ref="el"
    :href="href"
    :class="['btn', `btn--${variant}`]"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
  >
    <slot />
  </a>
  <button v-else ref="el" :type="type" :disabled="disabled" :class="['btn', `btn--${variant}`]">
    <slot />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.8rem 1.6rem;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.95rem;
  line-height: 1;
  cursor: pointer;
  border: 1px solid transparent;
  transition: transform 0.15s ease-out, box-shadow 0.3s, background-color 0.3s, border-color 0.3s;
}

.btn--primary {
  background: linear-gradient(135deg, #6d28d9, #0e7490);
  color: #fff;
}

.btn--primary:hover {
  box-shadow: 0 0 32px rgba(109, 40, 217, 0.65);
}

.btn--secondary {
  background: transparent;
  color: var(--text);
  border-color: rgba(255, 255, 255, 0.25);
}

.btn--secondary:hover {
  border-color: var(--cyan);
  background: rgba(34, 211, 238, 0.08);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  box-shadow: none;
}
</style>
