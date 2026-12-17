<script setup>
import { perfil } from '@/data/perfil'
import { useTypewriter, splitHighlight } from '@/composables/useTypewriter'

const { lineas, terminado } = useTypewriter(perfil.frase, { speed: 45, startDelay: 400 })
</script>

<template>
  <div class="intro">
    <p class="intro__hola">{{ perfil.saludo }}</p>
    <h1 class="intro__titulo">
      <span class="sr-only">{{ perfil.frase.join(' ') }}</span>
      <span class="intro__fantasma" aria-hidden="true">
        <template v-for="(linea, i) in perfil.frase" :key="i">
          {{ linea }}<br v-if="i < perfil.frase.length - 1" />
        </template>
      </span>
      <span class="intro__tipeado" aria-hidden="true">
        <template v-for="(linea, i) in lineas" :key="i">
          <template v-for="(parte, j) in splitHighlight(linea, perfil.nombreDestacado, perfil.frase[i])" :key="j">
            <span v-if="parte.destacado" class="shimmer">{{ parte.texto }}</span>
            <template v-else>{{ parte.texto }}</template>
          </template>
          <br v-if="i < lineas.length - 1" />
        </template>
        <span :class="['intro__cursor', { 'intro__cursor--parpadeo': terminado }]"></span>
      </span>
    </h1>
    <p class="intro__rol">{{ perfil.rol }}</p>
    <p class="intro__ayuda">Explora la red: haz clic en un nodo, arrástralo o usa Tab y Enter.</p>
  </div>
</template>

<style scoped>
.intro {
  position: fixed;
  z-index: 2;
  top: calc(var(--bar-h) + 0.5rem);
  left: 1.5rem;
  max-width: 400px;
  pointer-events: none;
}

.intro__hola {
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--cyan);
}

.intro__titulo {
  position: relative;
  margin: 0.35rem 0 0.5rem;
  font-size: clamp(1.6rem, 3vw, 2.4rem);
}

.intro__fantasma {
  visibility: hidden;
}

.intro__tipeado {
  position: absolute;
  inset: 0;
}

.intro__cursor {
  display: inline-block;
  width: 3px;
  height: 0.9em;
  margin-left: 4px;
  vertical-align: -0.08em;
  background: var(--cyan);
}

.intro__cursor--parpadeo {
  animation: parpadeo 1s steps(1) infinite;
}

.intro__rol {
  color: var(--text-muted);
  font-size: 0.95rem;
}

.intro__ayuda {
  margin-top: 0.6rem;
  font-size: 0.8rem;
  color: rgba(165, 176, 214, 0.75);
}

@keyframes parpadeo {
  50% {
    opacity: 0;
  }
}

@media (max-width: 700px) {
  .intro {
    left: 1rem;
    right: 1rem;
    max-width: none;
  }

  .intro__titulo {
    font-size: 1.45rem;
  }

  .intro__ayuda {
    display: none;
  }
}
</style>
