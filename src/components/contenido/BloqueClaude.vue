<script setup>
import { mdiCreation } from '@mdi/js'
import IconSvg from '@/components/ui/IconSvg.vue'
import { claude } from '@/data/claude'

defineProps({
  nivel: { type: Number, default: 3 },
  tituloId: { type: String, required: true },
})
</script>

<template>
  <section class="claude" :aria-labelledby="tituloId">
    <component :is="`h${nivel}`" :id="tituloId" class="claude__titulo">
      <IconSvg :path="mdiCreation" :size="22" /> {{ claude.titulo }}
    </component>
    <p class="claude__intro">{{ claude.intro }}</p>
    <ul class="claude__lista">
      <li v-for="c in claude.capacidades" :key="c.nombre" class="claude__item">
        <p class="claude__nombre"><IconSvg :path="c.icono" :size="20" /> {{ c.nombre }}</p>
        <p class="claude__texto">{{ c.descripcion }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.claude {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.1rem;
  border-radius: 16px;
  border: 1px solid rgba(217, 119, 87, 0.5);
  background: linear-gradient(135deg, rgba(217, 119, 87, 0.2), rgba(139, 92, 246, 0.12));
}

.claude__titulo,
.claude__nombre {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.claude__titulo {
  font-size: 1.15rem;
}

.claude__titulo :deep(svg),
.claude__nombre :deep(svg) {
  flex: none;
  color: #f0a184;
}

.claude__intro {
  font-size: 0.92rem;
}

.claude__lista {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(165px, 1fr));
  gap: 0.75rem;
}

.claude__item {
  padding: 0.85rem;
  border-radius: 12px;
  background: rgba(12, 9, 32, 0.55);
}

.claude__nombre {
  margin-bottom: 0.35rem;
  font-weight: 600;
}

.claude__texto {
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--text-muted);
}
</style>
