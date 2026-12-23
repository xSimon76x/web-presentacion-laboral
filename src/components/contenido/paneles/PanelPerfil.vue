<script setup>
import { mdiEmail, mdiMapMarker, mdiCreation } from '@mdi/js'
import IconSvg from '@/components/ui/IconSvg.vue'
import PiePortafolio from './PiePortafolio.vue'
import { perfil, redes } from '@/data/perfil'
import { claude } from '@/data/claude'

defineProps({
  nodo: { type: Object, required: true },
  grafo: { type: Object, required: true },
  nivel: { type: Number, default: 2 },
  tituloId: { type: String, default: 'panel-titulo' },
  interactivo: { type: Boolean, default: true },
  conPie: { type: Boolean, default: true },
})
defineEmits(['activar'])
</script>

<template>
  <div class="pn">
    <div class="perfil">
      <img class="perfil__foto" :src="perfil.foto" :alt="`Foto de ${perfil.nombreCompleto}`" />
      <div>
        <component :is="`h${nivel}`" :id="tituloId" class="pn-titulo">{{ perfil.nombreCompleto }}</component>
        <p class="pn-sub">{{ perfil.rol }}</p>
      </div>
    </div>
    <p class="perfil__claude">
      <IconSvg :path="mdiCreation" :size="18" />
      <span><strong>{{ claude.titulo }}:</strong> {{ claude.capacidades.map((c) => c.nombre).join(' · ') }}</span>
    </p>
    <p class="pn-texto">{{ perfil.presentacion }}</p>
    <a class="perfil__correo" :href="`mailto:${perfil.correo}`">
      <IconSvg :path="mdiEmail" :size="18" /> {{ perfil.correo }}
    </a>
    <p class="perfil__ubicacion"><IconSvg :path="mdiMapMarker" :size="18" /> {{ perfil.ubicacion }}</p>
    <ul class="pn-redes">
      <li v-for="red in redes" :key="red.nombre">
        <a :href="red.url" target="_blank" rel="noopener noreferrer">
          <IconSvg :path="red.icono" :size="18" /> {{ red.nombre }}
        </a>
      </li>
    </ul>
    <PiePortafolio v-if="conPie" />
  </div>
</template>

<style scoped>
.perfil {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.perfil__foto {
  width: 84px;
  height: 84px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid transparent;
  background: linear-gradient(#0c0920, #0c0920) padding-box, linear-gradient(135deg, #8b5cf6, #22d3ee) border-box;
}

.perfil__claude {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.85rem;
  border-radius: 12px;
  border: 1px solid rgba(217, 119, 87, 0.5);
  background: rgba(217, 119, 87, 0.15);
  font-size: 0.92rem;
}

.perfil__claude :deep(svg) {
  flex: none;
  color: #f0a184;
}

.perfil__ubicacion {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.92rem;
  color: var(--text-muted);
}

.perfil__correo {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.92rem;
}
</style>
