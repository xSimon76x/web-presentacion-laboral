<script setup>
import PanelContacto from '@/components/contenido/paneles/PanelContacto.vue'

defineProps({ grafo: { type: Object, required: true } })
</script>

<template>
  <PanelContacto
    :nodo="grafo.porId.get('seccion:contacto')"
    :grafo="grafo"
    :nivel="3"
    titulo-id="app-contacto"
    :con-titulo="false"
  />
</template>
