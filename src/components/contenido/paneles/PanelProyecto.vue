<script setup>
import { computed } from 'vue'
import { mdiGithub, mdiOpenInNew, mdiLock } from '@mdi/js'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import { avisoConfidencial } from '@/data/proyectos'
import { normalizarTecnologia } from '@/grafo/construirGrafo'

const props = defineProps({
  nodo: { type: Object, required: true },
  grafo: { type: Object, required: true },
  nivel: { type: Number, default: 2 },
  tituloId: { type: String, default: 'panel-titulo' },
  interactivo: { type: Boolean, default: true },
})
const emit = defineEmits(['activar'])

const p = computed(() => props.nodo.datos)
const idTecnologia = (t) => `tecnologia:${normalizarTecnologia(t.nombre)}`
</script>

<template>
  <article class="pn">
    <img class="pn-img" :src="p.imagen" :alt="`Captura de ${p.titulo}`" loading="lazy" />
    <component :is="`h${nivel}`" :id="tituloId" class="pn-titulo">{{ p.titulo }}</component>
    <p class="pn-texto">{{ p.descripcion }}</p>

    <h3 class="pn-subtitulo">Tecnologías</h3>
    <ul class="pn-chips">
      <li v-for="t in p.tecnologias" :key="t.nombre">
        <button v-if="interactivo" type="button" class="pn-chip" @click="emit('activar', idTecnologia(t))">
          <img :src="t.logo" alt="" /> {{ t.nombre }}
        </button>
        <span v-else class="pn-chip"><img :src="t.logo" alt="" /> {{ t.nombre }}</span>
      </li>
    </ul>

    <p v-if="p.accion.tipo === 'confidencial'" class="pn-aviso">
      <IconSvg :path="mdiLock" :size="16" /> {{ avisoConfidencial }}
    </p>
    <div v-else class="pn-acciones">
      <AppButton
        v-if="p.accion.tipo === 'repositorio'"
        :href="p.accion.url"
        variant="secondary"
        external
        :aria-label="`Repositorio de ${p.titulo}`"
      >
        <IconSvg :path="mdiGithub" :size="18" /> Repositorio
      </AppButton>
      <AppButton v-else :href="p.accion.url" external :aria-label="`Visitar sitio de ${p.titulo}`">
        Visitar sitio <IconSvg :path="mdiOpenInNew" :size="16" />
      </AppButton>
    </div>
  </article>
</template>
