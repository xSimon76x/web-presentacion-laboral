<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { mdiMonitor } from '@mdi/js'
import AuroraBackground from '@/components/ui/AuroraBackground.vue'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import BarraSuperior from '@/components/contenido/BarraSuperior.vue'
import VistaLista from '@/components/contenido/VistaLista.vue'
import PantallaArranque from '@/components/escritorio/PantallaArranque.vue'
import BarraMenu from '@/components/escritorio/BarraMenu.vue'
import IconosEscritorio from '@/components/escritorio/IconosEscritorio.vue'
import Dock from '@/components/escritorio/Dock.vue'
import VentanaApp from '@/components/escritorio/VentanaApp.vue'
import AppSobreMi from '@/components/escritorio/apps/AppSobreMi.vue'
import AppConocimientos from '@/components/escritorio/apps/AppConocimientos.vue'
import AppHistoria from '@/components/escritorio/apps/AppHistoria.vue'
import AppProyectos from '@/components/escritorio/apps/AppProyectos.vue'
import AppIntereses from '@/components/escritorio/apps/AppIntereses.vue'
import AppContacto from '@/components/escritorio/apps/AppContacto.vue'
import { grafo } from '@/grafo/datos'
import { apps, appPorId } from '@/escritorio/apps'
import {
  crearEstado, abrir, cerrar, enfocar, minimizar, alternarMaximizar, mover, redimensionar, ventanaActiva,
} from '@/escritorio/ventanas'
import { prefersReducedMotion } from '@/composables/useReducedMotion'
import { useMedia } from '@/composables/useMedia'
import { perfil } from '@/data/perfil'

const CONTENIDO = {
  'sobre-mi': AppSobreMi,
  conocimientos: AppConocimientos,
  historia: AppHistoria,
  proyectos: AppProyectos,
  intereses: AppIntereses,
  contacto: AppContacto,
}
const CLAVE_ARRANQUE = 'escritorio-arranque-visto'

const vista = ref(location.hash === '#lista' ? 'lista' : 'escritorio')
const movil = useMedia('(max-width: 767px)')
const estado = ref(crearEstado())
const area = ref({ ancho: 1200, alto: 700 })
const zonaVentanas = ref(null)
const arrancando = ref(
  vista.value === 'escritorio' && !sessionStorage.getItem(CLAVE_ARRANQUE) && !prefersReducedMotion(),
)

const activa = computed(() => ventanaActiva(estado.value))
const abiertas = computed(() => estado.value.ventanas.map((v) => v.id))

function abrirApp(id) {
  estado.value = abrir(estado.value, appPorId.get(id), area.value)
}

function enfocarVentana(id) {
  if (activa.value?.id !== id) estado.value = enfocar(estado.value, id)
}

// Al cerrar o minimizar, el foco vuelve al dock (o al ícono en el celular).
function devolverFoco(id) {
  const selector = movil.value ? `[data-icono="${id}"]` : `[data-dock="${id}"]`
  nextTick(() => document.querySelector(selector)?.focus())
}

function cerrarApp(id) {
  estado.value = cerrar(estado.value, id)
  devolverFoco(id)
}

function minimizarApp(id) {
  estado.value = minimizar(estado.value, id)
  devolverFoco(id)
}

function pulsarDock(id) {
  if (activa.value?.id === id) minimizarApp(id)
  else abrirApp(id)
}

function terminarArranque() {
  arrancando.value = false
  sessionStorage.setItem(CLAVE_ARRANQUE, '1')
  if (!estado.value.ventanas.length && !movil.value) abrirApp('sobre-mi')
}

function leerHash() {
  vista.value = location.hash === '#lista' ? 'lista' : 'escritorio'
  window.scrollTo(0, 0)
}

function irAVistaSimple() {
  location.hash = 'lista'
}

function volverAlEscritorio() {
  history.pushState(null, '', location.pathname + location.search)
  leerHash()
}

function teclaGlobal(e) {
  if (e.key !== 'Escape' || vista.value !== 'escritorio' || arrancando.value || !activa.value) return
  const t = e.target
  if ((t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') && t.value) return
  cerrarApp(activa.value.id)
}

let observador
function medirArea() {
  if (!zonaVentanas.value) return
  const r = zonaVentanas.value.getBoundingClientRect()
  area.value = { ancho: Math.round(r.width), alto: Math.round(r.height) }
}

onMounted(() => {
  window.addEventListener('keydown', teclaGlobal)
  window.addEventListener('hashchange', leerHash)
  window.addEventListener('popstate', leerHash)
  observador = new ResizeObserver(medirArea)
  if (zonaVentanas.value) observador.observe(zonaVentanas.value)
  medirArea()
  // En el celular se muestra primero la pantalla de inicio con los íconos.
  if (vista.value === 'escritorio' && !arrancando.value && !movil.value) abrirApp('sobre-mi')
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', teclaGlobal)
  window.removeEventListener('hashchange', leerHash)
  window.removeEventListener('popstate', leerHash)
  observador?.disconnect()
})

// La zona de ventanas se vuelve a observar al regresar desde la vista simple.
function registrarZona(el) {
  zonaVentanas.value = el
  if (el && observador) {
    observador.disconnect()
    observador.observe(el)
    medirArea()
  }
}
</script>

<template>
  <div class="fondo" aria-hidden="true"><AuroraBackground /></div>

  <template v-if="vista === 'escritorio'">
    <PantallaArranque v-if="arrancando" @terminado="terminarArranque" />
    <h1 class="sr-only">Escritorio de {{ perfil.nombreCompleto }}</h1>
    <BarraMenu :titulo-activo="activa ? appPorId.get(activa.id).titulo : ''" @vista-simple="irAVistaSimple" />
    <main class="escritorio">
      <IconosEscritorio :apps="apps" :un-toque="movil" @abrir="abrirApp" />
      <div :ref="registrarZona" class="escritorio__ventanas">
        <VentanaApp
          v-for="v in estado.ventanas"
          v-show="!v.minimizada && (!movil || activa?.id === v.id)"
          :key="v.id"
          :ventana="v"
          :app="appPorId.get(v.id)"
          :activa="activa?.id === v.id"
          :movil="movil"
          @enfocar="enfocarVentana(v.id)"
          @cerrar="cerrarApp(v.id)"
          @minimizar="minimizarApp(v.id)"
          @maximizar="estado = alternarMaximizar(estado, v.id)"
          @mover="(x, y) => (estado = mover(estado, v.id, x, y, area))"
          @redimensionar="(w, h) => (estado = redimensionar(estado, v.id, w, h, area))"
        >
          <component :is="CONTENIDO[v.id]" :grafo="grafo" />
        </VentanaApp>
      </div>
    </main>
    <Dock :apps="apps" :abiertas="abiertas" @pulsar="pulsarDock" />
  </template>

  <template v-else>
    <BarraSuperior @inicio="volverAlEscritorio">
      <AppButton variant="secondary" @click="volverAlEscritorio">
        <IconSvg :path="mdiMonitor" :size="18" />
        <span class="volver__txt">Volver al escritorio</span>
      </AppButton>
    </BarraSuperior>
    <main class="app">
      <VistaLista :grafo="grafo" />
    </main>
  </template>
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

.escritorio {
  position: fixed;
  inset: var(--menu-h) 0 0 0;
  z-index: 1;
  overflow: hidden;
}

.escritorio__ventanas {
  position: absolute;
  inset: 0 0 var(--dock-h) 0;
  pointer-events: none;
}

.escritorio__ventanas > * {
  pointer-events: auto;
}

@media (max-width: 767px) {
  .escritorio {
    overflow-y: auto;
  }
}

@media (max-width: 520px) {
  .volver__txt {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
  }
}
</style>
