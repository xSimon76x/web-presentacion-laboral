<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { mdiFormatListBulleted, mdiGraphOutline } from '@mdi/js'
import AuroraBackground from '@/components/ui/AuroraBackground.vue'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import BarraSuperior from '@/components/red/BarraSuperior.vue'
import IntroCentro from '@/components/red/IntroCentro.vue'
import RedNodos from '@/components/red/RedNodos.vue'
import PanelDetalle from '@/components/red/PanelDetalle.vue'
import VistaLista from '@/components/red/VistaLista.vue'
import { grafo } from '@/grafo/datos'
import { alActivar, alEscape, idsVisibles } from '@/grafo/estado'

const estado = ref({ expandida: null, seleccion: null })
const red = ref(null)
const vista = ref(location.hash === '#lista' ? 'lista' : 'red')

const nodoSeleccionado = computed(() => (estado.value.seleccion ? grafo.porId.get(estado.value.seleccion) : null))

function activar(id) {
  estado.value = alActivar(grafo, estado.value, id)
}

function cerrarPanel() {
  const id = estado.value.seleccion
  estado.value = alEscape(estado.value)
  if (!id) return
  if (idsVisibles(grafo, estado.value).has(id)) {
    red.value?.enfocar(id)
  } else {
    red.value?.enfocar(grafo.porId.get(id)?.padre || estado.value.expandida || 'centro')
  }
}

function irAlInicio() {
  estado.value = { expandida: null, seleccion: null }
  if (vista.value === 'lista') alternarVista()
  else red.value?.recentrar()
}

function leerHash() {
  vista.value = location.hash === '#lista' ? 'lista' : 'red'
  if (vista.value === 'lista') {
    estado.value = { expandida: null, seleccion: null }
    window.scrollTo(0, 0)
  }
}

function alternarVista() {
  if (vista.value === 'red') {
    location.hash = 'lista'
  } else {
    history.pushState(null, '', location.pathname + location.search)
    leerHash()
  }
}

function teclaGlobal(e) {
  if (e.key !== 'Escape' || vista.value !== 'red') return
  const t = e.target
  if ((t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') && t.value) return
  if (estado.value.seleccion) {
    cerrarPanel()
  } else {
    const seccion = estado.value.expandida
    estado.value = alEscape(estado.value)
    if (seccion) red.value?.enfocar(seccion)
  }
}

onMounted(() => {
  window.addEventListener('keydown', teclaGlobal)
  window.addEventListener('hashchange', leerHash)
  window.addEventListener('popstate', leerHash)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', teclaGlobal)
  window.removeEventListener('hashchange', leerHash)
  window.removeEventListener('popstate', leerHash)
})
</script>

<template>
  <div class="fondo" aria-hidden="true"><AuroraBackground /></div>

  <BarraSuperior :mostrar-recentrar="vista === 'red'" @inicio="irAlInicio" @recentrar="red?.recentrar()">
    <AppButton variant="secondary" @click="alternarVista">
      <IconSvg :path="vista === 'red' ? mdiFormatListBulleted : mdiGraphOutline" :size="18" />
      <span class="barra__txt">{{ vista === 'red' ? 'Vista lista' : 'Volver a la red' }}</span>
    </AppButton>
  </BarraSuperior>

  <main v-if="vista === 'red'" class="app app--red">
    <IntroCentro :class="{ 'intro--oculta': nodoSeleccionado }" />
    <RedNodos
      ref="red"
      :grafo="grafo"
      :expandida="estado.expandida"
      :seleccion="estado.seleccion"
      @activar="activar"
    />
    <PanelDetalle
      v-if="nodoSeleccionado"
      :nodo="nodoSeleccionado"
      :grafo="grafo"
      @cerrar="cerrarPanel"
      @activar="activar"
    />
  </main>

  <main v-else class="app">
    <VistaLista :grafo="grafo" />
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

/* En pantallas angostas la hoja inferior deja poco espacio: el texto de bienvenida se oculta para que se vea el nodo */
@media (max-width: 899px) {
  .intro--oculta {
    visibility: hidden;
  }
}

@media (max-width: 520px) {
  .barra__txt {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
  }
}
</style>
