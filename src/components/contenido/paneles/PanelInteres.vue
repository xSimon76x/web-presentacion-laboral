<script setup>
import IconSvg from '@/components/ui/IconSvg.vue'

defineProps({
  nodo: { type: Object, required: true },
  grafo: { type: Object, required: true },
  nivel: { type: Number, default: 2 },
  tituloId: { type: String, default: 'panel-titulo' },
  interactivo: { type: Boolean, default: true },
})
defineEmits(['activar'])
</script>

<template>
  <article class="pn">
    <div class="pn-icono"><IconSvg :path="nodo.datos.icono" :size="30" /></div>
    <component :is="`h${nivel}`" :id="tituloId" class="pn-titulo">{{ nodo.datos.titulo }}</component>
    <p class="pn-texto">{{ nodo.datos.descripcion }}</p>
  </article>
</template>
