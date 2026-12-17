<script setup>
import { computed } from 'vue'
import PanelPerfil from './paneles/PanelPerfil.vue'
import PanelProyecto from './paneles/PanelProyecto.vue'
import PanelHito from './paneles/PanelHito.vue'
import PanelInteres from './paneles/PanelInteres.vue'
import PanelContacto from './paneles/PanelContacto.vue'
import PiePortafolio from './paneles/PiePortafolio.vue'
import { navegacion } from '@/data/navegacion'
import { perfil } from '@/data/perfil'
import { proyectosIntro } from '@/data/proyectos'

const props = defineProps({ grafo: { type: Object, required: true } })

const titulo = (id) => navegacion.find((n) => n.id === id).titulo
const porTipo = (tipo) => props.grafo.nodos.filter((n) => n.tipo === tipo)
const idLista = (nodo) => `lista-${nodo.id.replace(':', '-')}`

const tecnologias = computed(() => porTipo('tecnologia').filter((n) => n.datos.enConocimientos))
const hitos = computed(() => porTipo('hito'))
const proyectos = computed(() => porTipo('proyecto'))
const intereses = computed(() => porTipo('interes'))
const centro = computed(() => props.grafo.porId.get('centro'))
const nodoContacto = computed(() => props.grafo.porId.get('seccion:contacto'))
</script>

<template>
  <div class="lista container">
    <header class="lista__cabecera">
      <p class="lista__hola">{{ perfil.saludo }}</p>
      <h1 class="lista__titulo">{{ perfil.frase.join(' ') }}</h1>
      <p class="pn-sub">{{ perfil.rol }}</p>
    </header>

    <section class="lista__seccion" aria-labelledby="lista-h-sobre-mi">
      <h2 id="lista-h-sobre-mi" class="lista__h2">{{ titulo('sobre-mi') }}</h2>
      <PanelPerfil :nodo="centro" :grafo="grafo" :nivel="3" titulo-id="lista-perfil" :interactivo="false" :con-pie="false" />
    </section>

    <section class="lista__seccion" aria-labelledby="lista-h-conocimientos">
      <h2 id="lista-h-conocimientos" class="lista__h2">{{ titulo('conocimientos') }}</h2>
      <ul class="lista__tec">
        <li v-for="t in tecnologias" :key="t.id" class="pn-chip">
          <img :src="t.datos.logo" alt="" /> {{ t.etiqueta }}
        </li>
      </ul>
    </section>

    <section class="lista__seccion" aria-labelledby="lista-h-historia">
      <h2 id="lista-h-historia" class="lista__h2">{{ titulo('historia') }}</h2>
      <ol class="lista__grilla">
        <li v-for="h in hitos" :key="h.id" class="lista__item lista__item--hito">
          <PanelHito :nodo="h" :grafo="grafo" :nivel="3" :titulo-id="idLista(h)" :interactivo="false" />
        </li>
      </ol>
    </section>

    <section class="lista__seccion" aria-labelledby="lista-h-proyectos">
      <h2 id="lista-h-proyectos" class="lista__h2">{{ titulo('proyectos') }}</h2>
      <p class="pn-texto">{{ proyectosIntro }}</p>
      <ul class="lista__grilla">
        <li v-for="p in proyectos" :key="p.id" class="lista__item lista__item--proyecto">
          <PanelProyecto :nodo="p" :grafo="grafo" :nivel="3" :titulo-id="idLista(p)" :interactivo="false" />
        </li>
      </ul>
    </section>

    <section class="lista__seccion" aria-labelledby="lista-h-intereses">
      <h2 id="lista-h-intereses" class="lista__h2">{{ titulo('intereses') }}</h2>
      <ul class="lista__grilla lista__grilla--4">
        <li v-for="i in intereses" :key="i.id" class="lista__item lista__item--interes">
          <PanelInteres :nodo="i" :grafo="grafo" :nivel="3" :titulo-id="idLista(i)" :interactivo="false" />
        </li>
      </ul>
    </section>

    <section class="lista__seccion" aria-labelledby="lista-h-contacto">
      <h2 id="lista-h-contacto" class="lista__h2">{{ titulo('contacto') }}</h2>
      <div class="lista__item lista__contacto">
        <PanelContacto
          :nodo="nodoContacto"
          :grafo="grafo"
          :nivel="3"
          titulo-id="lista-contacto"
          :interactivo="false"
          :con-titulo="false"
        />
      </div>
    </section>

    <footer class="lista__pie">
      <PiePortafolio />
    </footer>
  </div>
</template>

<style scoped>
.lista {
  padding: calc(var(--bar-h) + 1.5rem) 0 3rem;
}

.lista__cabecera {
  margin-bottom: 2.5rem;
}

.lista__hola {
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--cyan);
}

.lista__titulo {
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  margin: 0.4rem 0;
}

.lista__seccion {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  margin-bottom: 3rem;
}

.lista__h2 {
  font-size: 1.6rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--glass-border);
}

.lista__tec {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.lista__grilla {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.25rem;
}

.lista__grilla--4 {
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
}

.lista__item {
  padding: 1.25rem;
  border-radius: 16px;
  background: rgba(14, 10, 38, 0.7);
  border: 1px solid var(--glass-border);
  border-left: 3px solid var(--c, var(--c-seccion));
}

.lista__item--hito { --c: var(--c-hito); }
.lista__item--proyecto { --c: var(--c-proyecto); }
.lista__item--interes { --c: var(--c-interes); }

.lista__contacto {
  max-width: 640px;
}

.lista__pie {
  margin-top: 1rem;
}
</style>
