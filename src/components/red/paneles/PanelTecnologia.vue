<script setup>
import { computed } from 'vue'
import { mdiChevronRight } from '@mdi/js'
import IconSvg from '@/components/ui/IconSvg.vue'

const props = defineProps({
  nodo: { type: Object, required: true },
  grafo: { type: Object, required: true },
  nivel: { type: Number, default: 2 },
  tituloId: { type: String, default: 'panel-titulo' },
  interactivo: { type: Boolean, default: true },
})
const emit = defineEmits(['activar'])

const usadaEn = computed(() =>
  props.grafo.enlaces
    .filter((e) => e.tipo === 'usa' && e.hasta === props.nodo.id)
    .map((e) => props.grafo.porId.get(e.desde)),
)
</script>

<template>
  <article class="pn">
    <div class="pn-cabecera">
      <component :is="`h${nivel}`" :id="tituloId" class="pn-titulo">{{ nodo.etiqueta }}</component>
      <img v-if="nodo.datos.logo" class="pn-logo" :src="nodo.datos.logo" alt="" />
    </div>
    <p v-if="nodo.datos.enConocimientos" class="pn-sub">Forma parte de mis conocimientos.</p>
    <template v-if="usadaEn.length">
      <h3 class="pn-subtitulo">Usada en</h3>
      <ul class="pn-lista">
        <li v-for="p in usadaEn" :key="p.id">
          <button v-if="interactivo" type="button" class="pn-enlace-nodo" @click="emit('activar', p.id)">
            {{ p.etiqueta }} <IconSvg :path="mdiChevronRight" :size="18" />
          </button>
          <span v-else class="pn-texto">{{ p.etiqueta }}</span>
        </li>
      </ul>
    </template>
  </article>
</template>
