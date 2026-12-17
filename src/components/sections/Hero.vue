<script setup>
import { ref } from 'vue'
import { mdiArrowRight } from '@mdi/js'
import AuroraBackground from '@/components/ui/AuroraBackground.vue'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import { perfil } from '@/data/perfil'
import { useTypewriter, splitHighlight } from '@/composables/useTypewriter'
import { useCursorGlow } from '@/composables/useCursorGlow'

const hero = ref(null)
useCursorGlow(hero)
const { lineas, terminado } = useTypewriter(perfil.frase, { speed: 45, startDelay: 500 })
</script>

<template>
  <section id="inicio" ref="hero" class="hero">
    <AuroraBackground />
    <div class="hero__glow" aria-hidden="true"></div>

    <div class="hero__inner container">
      <div class="hero__text">
        <p class="hero__hi">
          {{ perfil.saludo }} <span class="hero__wave" aria-hidden="true">👋</span>
        </p>

        <h1 class="hero__title">
          <span class="sr-only">{{ perfil.frase.join(' ') }}</span>
          <span class="hero__ghost" aria-hidden="true">
            <template v-for="(linea, i) in perfil.frase" :key="i">
              {{ linea }}<br v-if="i < perfil.frase.length - 1" />
            </template>
          </span>
          <span class="hero__typed" aria-hidden="true">
            <template v-for="(linea, i) in lineas" :key="i">
              <template v-for="(parte, j) in splitHighlight(linea, perfil.nombreDestacado, perfil.frase[i])" :key="j">
                <span v-if="parte.destacado" class="shimmer">{{ parte.texto }}</span>
                <template v-else>{{ parte.texto }}</template>
              </template>
              <br v-if="i < lineas.length - 1" />
            </template>
            <span :class="['hero__caret', { 'hero__caret--blink': terminado }]"></span>
          </span>
        </h1>

        <p class="hero__rol">{{ perfil.rol }}</p>

        <div class="hero__actions">
          <AppButton href="#proyectos" magnetic>
            Ver proyectos <IconSvg :path="mdiArrowRight" :size="18" />
          </AppButton>
          <AppButton href="#contacto" variant="secondary">Contacto</AppButton>
        </div>
      </div>

      <div class="hero__visual">
        <div class="hero__avatar">
          <span class="hero__ring" aria-hidden="true"></span>
          <img :src="perfil.foto" :alt="`Foto de ${perfil.nombreCompleto}`" />
        </div>
        <span
          v-for="(tec, i) in perfil.tecnologiasFlotantes"
          :key="tec"
          :class="['hero__chip', `hero__chip--${i + 1}`]"
          aria-hidden="true"
        >
          {{ tec }}
        </span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  align-items: center;
  padding: calc(var(--nav-h) + 2rem) 0 4rem;
  overflow: hidden;
}

.hero__glow {
  position: absolute;
  left: var(--gx, 50%);
  top: var(--gy, 40%);
  width: 520px;
  height: 520px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1), transparent 60%);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.4s;
}

.hero.glow-on .hero__glow {
  opacity: 1;
}

.hero__inner {
  position: relative;
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 3rem;
  align-items: center;
}

.hero__hi {
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #67e8f9;
}

.hero__wave {
  display: inline-block;
  transform-origin: 70% 70%;
  animation: wave 2.4s ease-in-out infinite;
}

@keyframes wave {
  0%, 60%, 100% { transform: rotate(0); }
  10%, 30% { transform: rotate(14deg); }
  20% { transform: rotate(-8deg); }
}

.hero__title {
  display: grid;
  margin: 1rem 0 1.25rem;
  font-size: clamp(2.4rem, 5.6vw, 4.2rem);
  font-weight: 700;
  line-height: 1.08;
}

.hero__ghost,
.hero__typed {
  grid-area: 1 / 1;
}

.hero__ghost {
  visibility: hidden;
}

.hero__caret {
  display: inline-block;
  width: 3px;
  height: 0.9em;
  margin-left: 4px;
  vertical-align: -0.08em;
  background: var(--cyan);
}

.hero__caret--blink {
  animation: caret 1s steps(1) infinite;
}

@keyframes caret {
  50% { opacity: 0; }
}

.hero__rol {
  color: var(--text-muted);
  font-size: 1.05rem;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 2.25rem;
}

.hero__visual {
  position: relative;
  height: 380px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero__avatar {
  position: relative;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  animation: bob 5s ease-in-out infinite;
}

.hero__ring {
  position: absolute;
  inset: -5px;
  border-radius: 50%;
  background: conic-gradient(var(--violet), var(--cyan), var(--pink), var(--violet));
  animation: spin 5s linear infinite;
  box-shadow: 0 0 60px rgba(139, 92, 246, 0.45);
}

.hero__avatar img {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 5px solid var(--bg);
  background: #0d1230;
}

.hero__chip {
  position: absolute;
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 500;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  animation: bob 4s ease-in-out infinite;
}

.hero__chip--1 { top: 8%; left: 6%; }
.hero__chip--2 { top: 18%; right: 2%; animation-delay: -1s; }
.hero__chip--3 { bottom: 14%; left: 0; animation-delay: -2s; }
.hero__chip--4 { bottom: 4%; right: 10%; animation-delay: -3s; }

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes bob {
  50% { transform: translateY(-10px); }
}

@media (max-width: 900px) {
  .hero__inner {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 1.5rem;
  }

  .hero__visual {
    order: -1;
    height: 260px;
  }

  .hero__avatar {
    width: 180px;
    height: 180px;
  }

  .hero__actions {
    justify-content: center;
  }
}
</style>
