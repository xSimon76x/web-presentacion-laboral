<script setup>
import { computed } from 'vue'
import PanelInteres from '@/components/contenido/paneles/PanelInteres.vue'

const props = defineProps({ grafo: { type: Object, required: true } })

const intereses = computed(() => props.grafo.nodos.filter((n) => n.tipo === 'interes'))
const idTitulo = (n) => `app-${n.id.replace(':', '-')}`
</script>

<template>
  <ul class="intereses">
    <li v-for="i in intereses" :key="i.id" class="intereses__item">
      <PanelInteres :nodo="i" :grafo="grafo" :nivel="3" :titulo-id="idTitulo(i)" />
    </li>
  </ul>
</template>

<style scoped>
.intereses {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 1rem;
}

.intereses__item {
  padding: 1.1rem;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-top: 3px solid #db2777;
}
</style>
