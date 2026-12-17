<script setup>
import { ref, computed, nextTick } from 'vue'
import { mdiArrowLeft, mdiChevronRight } from '@mdi/js'
import IconSvg from '@/components/ui/IconSvg.vue'
import PanelHito from '@/components/contenido/paneles/PanelHito.vue'

const props = defineProps({ grafo: { type: Object, required: true } })

const hitos = computed(() => props.grafo.nodos.filter((n) => n.tipo === 'hito'))
const elegido = ref(null)
const contenedor = ref(null)

function ver(id) {
  elegido.value = id
  nextTick(() => contenedor.value?.querySelector('.pn-atras')?.focus())
}

function volver() {
  const id = elegido.value
  elegido.value = null
  nextTick(() => contenedor.value?.querySelector(`[data-hito="${id}"]`)?.focus())
}
</script>

<template>
  <div ref="contenedor">
    <div v-if="elegido" class="detalle">
      <button type="button" class="pn-atras" @click="volver"><IconSvg :path="mdiArrowLeft" :size="18" /> Atrás</button>
      <PanelHito :nodo="grafo.porId.get(elegido)" :grafo="grafo" :nivel="3" titulo-id="app-historia-titulo" />
    </div>
    <ol v-else class="linea">
      <li v-for="h in hitos" :key="h.id" class="linea__item">
        <button type="button" class="linea__btn" :data-hito="h.id" @click="ver(h.id)">
          <span class="linea__punto" aria-hidden="true"></span>
          <img v-if="h.datos.logo" class="linea__logo" :src="h.datos.logo" alt="" />
          <span class="linea__texto">
            <span class="linea__fecha">{{ h.datos.fecha }}</span>
            <span class="linea__titulo">{{ h.datos.titulo }}</span>
            <span class="linea__sub">{{ h.datos.sub }}</span>
          </span>
          <IconSvg :path="mdiChevronRight" :size="20" />
        </button>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.linea {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding-left: 1rem;
}

.linea::before {
  content: '';
  position: absolute;
  left: 4px;
  top: 0.5rem;
  bottom: 0.5rem;
  width: 2px;
  background: linear-gradient(#fbbf24, rgba(251, 191, 36, 0.15));
}

.linea__btn {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.7rem 0.85rem;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text);
  text-align: left;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
}

.linea__btn:hover,
.linea__btn:focus-visible {
  background: rgba(251, 191, 36, 0.1);
  border-color: rgba(251, 191, 36, 0.45);
}

.linea__punto {
  position: absolute;
  left: -1rem;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #fbbf24;
  box-shadow: 0 0 10px #fbbf24;
}

.linea__logo {
  width: 40px;
  height: 40px;
  flex: none;
  padding: 4px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.93);
  object-fit: contain;
}

.linea__texto {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.linea__fecha {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #fbbf24;
}

.linea__titulo {
  font-weight: 600;
}

.linea__sub {
  font-size: 0.82rem;
  color: var(--text-muted);
}

.detalle {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

</style>
