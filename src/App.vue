<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import AuroraBackground from '@/components/ui/AuroraBackground.vue'
import RedNodos from '@/components/red/RedNodos.vue'
import { grafo } from '@/grafo/datos'
import { alActivar, alEscape } from '@/grafo/estado'

const estado = ref({ expandida: null, seleccion: null })
const red = ref(null)

function activar(id) {
  estado.value = alActivar(grafo, estado.value, id)
}

function teclaGlobal(e) {
  if (e.key === 'Escape') estado.value = alEscape(estado.value)
}

onMounted(() => window.addEventListener('keydown', teclaGlobal))
onBeforeUnmount(() => window.removeEventListener('keydown', teclaGlobal))
</script>

<template>
  <div class="fondo" aria-hidden="true"><AuroraBackground /></div>
  <main class="app app--red">
    <RedNodos
      ref="red"
      :grafo="grafo"
      :expandida="estado.expandida"
      :seleccion="estado.seleccion"
      @activar="activar"
    />
  </main>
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
