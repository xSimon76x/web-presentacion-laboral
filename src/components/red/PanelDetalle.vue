<script setup>
import { computed, ref, watch, onMounted, nextTick } from 'vue'
import { mdiClose } from '@mdi/js'
import IconSvg from '@/components/ui/IconSvg.vue'
import PanelPerfil from './paneles/PanelPerfil.vue'
import PanelProyecto from './paneles/PanelProyecto.vue'
import PanelHito from './paneles/PanelHito.vue'
import PanelTecnologia from './paneles/PanelTecnologia.vue'
import PanelInteres from './paneles/PanelInteres.vue'
import PanelContacto from './paneles/PanelContacto.vue'

const props = defineProps({
  nodo: { type: Object, required: true },
  grafo: { type: Object, required: true },
})
const emit = defineEmits(['cerrar', 'activar'])

const POR_TIPO = {
  proyecto: PanelProyecto,
  hito: PanelHito,
  tecnologia: PanelTecnologia,
  interes: PanelInteres,
}

const componente = computed(() => {
  const { tipo, id } = props.nodo
  if (tipo === 'centro' || id === 'seccion:sobre-mi') return PanelPerfil
  if (id === 'seccion:contacto') return PanelContacto
  return POR_TIPO[tipo] ?? null
})

const panel = ref(null)
const contenido = ref(null)

function enfocar() {
  nextTick(() => {
    contenido.value?.scrollTo?.(0, 0)
    panel.value?.focus()
  })
}

onMounted(enfocar)
watch(() => props.nodo.id, enfocar)
</script>

<template>
  <aside ref="panel" class="panel" role="dialog" aria-labelledby="panel-titulo" tabindex="-1">
    <button class="panel__cerrar" type="button" aria-label="Cerrar panel" @click="emit('cerrar')">
      <IconSvg :path="mdiClose" :size="20" />
    </button>
    <div ref="contenido" class="panel__contenido">
      <component :is="componente" v-if="componente" :nodo="nodo" :grafo="grafo" @activar="(id) => emit('activar', id)" />
    </div>
  </aside>
</template>

<style scoped>
.panel {
  position: fixed;
  z-index: 20;
  top: calc(var(--bar-h) + 10px);
  right: 12px;
  bottom: 12px;
  width: min(420px, calc(100% - 24px));
  display: flex;
  flex-direction: column;
  border-radius: 18px;
  background: rgba(14, 10, 38, 0.86);
  border: 1px solid rgba(167, 139, 250, 0.35);
  backdrop-filter: blur(16px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  animation: entrar 0.35s ease;
}

.panel:focus {
  outline: none;
}

.panel:focus-visible {
  outline: 2px solid var(--cyan);
}

.panel__cerrar {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 1;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid var(--glass-border);
  background: rgba(5, 3, 15, 0.7);
  cursor: pointer;
}

.panel__cerrar:hover {
  border-color: var(--cyan);
}

.panel__contenido {
  overflow-y: auto;
  padding: 1.5rem 1.4rem 1.6rem;
}

@keyframes entrar {
  from {
    opacity: 0;
    transform: translateX(24px);
  }
}

@media (max-width: 899px) {
  .panel {
    top: auto;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: 75vh;
    height: 75dvh;
    border-radius: 20px 20px 0 0;
    animation-name: subir;
  }

  @keyframes subir {
    from {
      transform: translateY(40px);
      opacity: 0;
    }
  }
}
</style>
