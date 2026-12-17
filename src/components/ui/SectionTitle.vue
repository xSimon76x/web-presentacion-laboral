<script setup>
defineProps({
  numero: { type: String, required: true },
  titulo: { type: String, required: true },
})
</script>

<template>
  <header class="section-title" data-reveal>
    <span class="section-title__tag">{{ numero }}</span>
    <h2 class="section-title__h">{{ titulo }}</h2>
    <span class="section-title__line" aria-hidden="true"></span>
  </header>
</template>

<style scoped>
.section-title {
  text-align: center;
  margin-bottom: 3.5rem;
}

.section-title__tag {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--cyan);
}

.section-title__tag::before,
.section-title__tag::after {
  content: '';
  width: 22px;
  height: 1px;
  background: currentColor;
  opacity: 0.6;
}

.section-title__h {
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 700;
  margin: 0.5rem 0 1rem;
}

.section-title__line {
  display: block;
  width: 0;
  height: 3px;
  margin: 0 auto;
  border-radius: 3px;
  background: var(--grad);
  transition: width 0.8s ease 0.3s;
}

.section-title.is-visible .section-title__line {
  width: 56px;
}
</style>
