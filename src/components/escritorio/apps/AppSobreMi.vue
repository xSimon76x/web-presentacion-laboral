<script setup>
import PanelPerfil from '@/components/contenido/paneles/PanelPerfil.vue'
import { perfil } from '@/data/perfil'
import { useTypewriter, splitHighlight } from '@/composables/useTypewriter'

defineProps({ grafo: { type: Object, required: true } })

const { lineas, terminado } = useTypewriter(perfil.frase, { speed: 45, startDelay: 300 })
</script>

<template>
  <div class="sobre">
    <div class="sobre__intro">
      <p class="sobre__hola">{{ perfil.saludo }}</p>
      <p class="sobre__frase">
        <span class="sr-only">{{ perfil.frase.join(' ') }}</span>
        <span class="sobre__fantasma" aria-hidden="true">
          <template v-for="(linea, i) in perfil.frase" :key="i">
            {{ linea }}<br v-if="i < perfil.frase.length - 1" />
          </template>
        </span>
        <span class="sobre__tipeado" aria-hidden="true">
          <template v-for="(linea, i) in lineas" :key="i">
            <template v-for="(parte, j) in splitHighlight(linea, perfil.nombreDestacado, perfil.frase[i])" :key="j">
              <span v-if="parte.destacado" class="shimmer">{{ parte.texto }}</span>
              <template v-else>{{ parte.texto }}</template>
            </template>
            <br v-if="i < lineas.length - 1" />
          </template>
          <span :class="['sobre__cursor', { 'sobre__cursor--parpadeo': terminado }]"></span>
        </span>
      </p>
    </div>
    <PanelPerfil :nodo="grafo.porId.get('centro')" :grafo="grafo" :nivel="3" titulo-id="app-sobre-mi-titulo" />
  </div>
</template>

<style scoped>
.sobre {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

.sobre__intro {
  padding-bottom: 1.2rem;
  border-bottom: 1px solid var(--glass-border);
}

.sobre__hola {
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--cyan);
}

.sobre__frase {
  position: relative;
  margin-top: 0.35rem;
  font: 700 clamp(1.5rem, 3vw, 2.1rem) / 1.15 var(--font-title);
}

.sobre__fantasma {
  visibility: hidden;
}

.sobre__tipeado {
  position: absolute;
  inset: 0;
}

.sobre__cursor {
  display: inline-block;
  width: 3px;
  height: 0.9em;
  margin-left: 4px;
  vertical-align: -0.08em;
  background: var(--cyan);
}

.sobre__cursor--parpadeo {
  animation: parpadeo 1s steps(1) infinite;
}

@keyframes parpadeo {
  50% {
    opacity: 0;
  }
}
</style>
