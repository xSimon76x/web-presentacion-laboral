<script setup>
import { ref, computed, nextTick } from 'vue'
import { mdiArrowLeft, mdiLock } from '@mdi/js'
import IconSvg from '@/components/ui/IconSvg.vue'
import PanelProyecto from '@/components/contenido/paneles/PanelProyecto.vue'
import { proyectosIntro } from '@/data/proyectos'

const props = defineProps({ grafo: { type: Object, required: true } })

const proyectos = computed(() => props.grafo.nodos.filter((n) => n.tipo === 'proyecto'))
const elegido = ref(null)
const contenedor = ref(null)

function ver(id) {
  elegido.value = id
  nextTick(() => contenedor.value?.querySelector('.pn-atras')?.focus())
}

function volver() {
  const id = elegido.value
  elegido.value = null
  nextTick(() => contenedor.value?.querySelector(`[data-proyecto="${id}"]`)?.focus())
}
</script>

<template>
  <div ref="contenedor">
    <div v-if="elegido" class="detalle">
      <button type="button" class="pn-atras" @click="volver"><IconSvg :path="mdiArrowLeft" :size="18" /> Atrás</button>
      <PanelProyecto
        :nodo="grafo.porId.get(elegido)"
        :grafo="grafo"
        :nivel="3"
        titulo-id="app-proyectos-titulo"
        :interactivo="false"
      />
    </div>
    <div v-else class="explorador">
      <p class="pn-texto">{{ proyectosIntro }}</p>
      <ul class="explorador__grilla">
        <li v-for="p in proyectos" :key="p.id">
          <button type="button" class="archivo" :data-proyecto="p.id" @click="ver(p.id)">
            <img class="archivo__img" :src="p.datos.imagen" alt="" loading="lazy" />
            <span class="archivo__nombre">{{ p.datos.titulo }}</span>
            <span class="archivo__tec">
              <img v-for="t in p.datos.tecnologias" :key="t.nombre" :src="t.logo" :alt="t.nombre" :title="t.nombre" />
              <IconSvg v-if="p.datos.accion.tipo === 'confidencial'" class="archivo__candado" :path="mdiLock" :size="14" />
            </span>
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.detalle,
.explorador {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.explorador__grilla {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 0.9rem;
}

.archivo {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 0.6rem;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text);
  text-align: left;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s, transform 0.2s;
}

.archivo:hover,
.archivo:focus-visible {
  background: rgba(34, 211, 238, 0.08);
  border-color: rgba(34, 211, 238, 0.45);
  transform: translateY(-2px);
}

.archivo__img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 10px;
}

.archivo__nombre {
  font-weight: 600;
  font-size: 0.92rem;
}

.archivo__tec {
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.archivo__tec img {
  width: 22px;
  height: 22px;
  padding: 3px;
  border-radius: 6px;
  background: #fff;
  object-fit: contain;
}

.archivo__candado {
  margin-left: auto;
  color: var(--text-muted);
}
</style>
