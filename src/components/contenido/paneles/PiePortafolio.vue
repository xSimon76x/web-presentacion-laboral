<script setup>
import { footer } from '@/data/footer'
</script>

<template>
  <div class="pie">
    <h3 class="pn-subtitulo">Situación actual</h3>
    <p class="pn-texto">{{ footer.situacionActual }}</p>
    <p class="pie__tec">
      Tecnologías usadas:
      <span v-for="t in footer.tecnologiasUsadas" :key="t" class="pie__tag">{{ t }}</span>
    </p>
    <p class="pie__copy">{{ footer.copyright }} {{ footer.autor }}</p>
  </div>
</template>

<style scoped>
.pie {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding-top: 1rem;
  border-top: 1px solid var(--glass-border);
}

.pie__tec {
  font-size: 0.85rem;
  color: var(--text-muted);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
}

.pie__tag {
  padding: 0.1rem 0.6rem;
  border-radius: 999px;
  border: 1px solid rgba(34, 211, 238, 0.4);
  color: var(--cyan);
  font-size: 0.8rem;
}

.pie__copy {
  font-size: 0.78rem;
  color: var(--text-muted);
}
</style>
