<script setup>
import { computed } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'

const props = defineProps({
  nodo: { type: Object, required: true },
  grafo: { type: Object, required: true },
  nivel: { type: Number, default: 2 },
  tituloId: { type: String, default: 'panel-titulo' },
  interactivo: { type: Boolean, default: true },
})
defineEmits(['activar'])

const h = computed(() => props.nodo.datos)
</script>

<template>
  <article class="pn">
    <img class="pn-img" :src="h.imagen" alt="" loading="lazy" />
    <div class="pn-cabecera">
      <div>
        <p class="pn-meta">{{ h.fecha }}</p>
        <component :is="`h${nivel}`" :id="tituloId" class="pn-titulo">{{ h.titulo }}</component>
        <p class="pn-sub">{{ h.sub }}</p>
      </div>
      <img v-if="h.logo" class="pn-logo" :src="h.logo" :alt="`Logo ${h.logoAlt}`" />
    </div>
    <p class="pn-texto">{{ h.descripcion }}</p>
    <div v-if="h.enlace" class="pn-acciones">
      <AppButton :href="h.enlace.url" variant="secondary" external>
        <IconSvg :path="h.enlace.icono" :size="18" /> {{ h.enlace.texto }}
      </AppButton>
    </div>
  </article>
</template>
