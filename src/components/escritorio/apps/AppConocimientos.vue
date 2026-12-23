<script setup>
import BloqueClaude from '@/components/contenido/BloqueClaude.vue'
import { conocimientos } from '@/data/conocimientos'
</script>

<template>
  <BloqueClaude class="destacado" titulo-id="app-conocimientos-claude" />
  <ul class="tec" aria-label="Tecnologías que conozco">
    <li v-for="t in conocimientos" :key="t.nombre" class="tec__item">
      <span class="tec__logo"><img :src="t.logo" alt="" /></span>
      <span class="tec__nombre">{{ t.nombre }}</span>
    </li>
  </ul>
</template>

<style scoped>
.destacado {
  margin-bottom: 1.25rem;
}

.tec {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
  gap: 1rem 0.75rem;
}

.tec__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 0.4rem;
  border-radius: 12px;
  transition: background 0.2s;
}

.tec__item:hover {
  background: rgba(255, 255, 255, 0.06);
}

.tec__logo {
  width: 60px;
  height: 60px;
  display: grid;
  place-items: center;
  padding: 10px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.93);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
}

.tec__logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.tec__nombre {
  font-size: 0.85rem;
  text-align: center;
}
</style>
