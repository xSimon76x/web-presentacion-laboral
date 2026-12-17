<script setup>
import { ref } from 'vue'
import { mdiGithub, mdiOpenInNew, mdiLock } from '@mdi/js'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import TiltCard from '@/components/ui/TiltCard.vue'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import { proyectos, proyectosIntro, avisoConfidencial } from '@/data/proyectos'
import { useReveal } from '@/composables/useReveal'

const root = ref(null)
useReveal(root, { stagger: 110 })
</script>

<template>
  <section id="proyectos" ref="root" class="section section--alt">
    <div class="container">
      <SectionTitle numero="04" titulo="Proyectos" />
      <p class="intro" data-reveal>{{ proyectosIntro }}</p>

      <ul class="proyectos">
        <li v-for="p in proyectos" :key="p.id" data-reveal>
          <TiltCard>
            <article class="proyecto">
              <div class="proyecto__media">
                <img :src="p.imagen" :alt="`Captura de ${p.titulo}`" loading="lazy" />
                <ul class="proyecto__tecs">
                  <li v-for="t in p.tecnologias" :key="t.nombre" :title="t.nombre">
                    <img :src="t.logo" :alt="t.nombre" loading="lazy" />
                  </li>
                </ul>
              </div>
              <div class="proyecto__body">
                <h3 class="proyecto__titulo">{{ p.titulo }}</h3>
                <p class="proyecto__desc">{{ p.descripcion }}</p>
                <p v-if="p.accion.tipo === 'confidencial'" class="proyecto__aviso">
                  <IconSvg :path="mdiLock" :size="16" /> {{ avisoConfidencial }}
                </p>
                <AppButton
                  v-else-if="p.accion.tipo === 'repositorio'"
                  :href="p.accion.url"
                  variant="secondary"
                  external
                  :aria-label="`Repositorio de ${p.titulo}`"
                >
                  <IconSvg :path="mdiGithub" :size="18" /> Repositorio
                </AppButton>
                <AppButton v-else :href="p.accion.url" external :aria-label="`Visitar sitio de ${p.titulo}`">
                  Visitar sitio <IconSvg :path="mdiOpenInNew" :size="16" />
                </AppButton>
              </div>
            </article>
          </TiltCard>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.intro {
  max-width: 640px;
  margin: -1.5rem auto 3rem;
  text-align: center;
  color: var(--text-muted);
}

.proyectos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
}

.proyecto {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.proyecto__media {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
}

.proyecto__media > img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

@media (hover: hover) {
  .proyecto:hover .proyecto__media > img {
    transform: scale(1.06);
  }
}

.proyecto__media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 45%, rgba(13, 19, 40, 0.95));
}

.proyecto__tecs {
  position: absolute;
  left: 1rem;
  bottom: 0.9rem;
  z-index: 1;
  display: flex;
  gap: 0.5rem;
}

.proyecto__tecs li {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.92);
}

.proyecto__tecs img {
  width: 26px;
  height: 26px;
  object-fit: contain;
}

.proyecto__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  flex: 1;
  padding: 1.25rem 1.5rem 1.6rem;
}

.proyecto__titulo {
  font-size: 1.25rem;
}

.proyecto__desc {
  flex: 1;
  font-size: 0.95rem;
  color: var(--text-muted);
  text-align: justify;
  hyphens: auto;
}

@media (max-width: 600px) {
  .proyecto__desc {
    text-align: left;
  }
}

.proyecto__aviso {
  display: flex;
  gap: 0.5rem;
  align-items: flex-start;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text);
  padding: 0.7rem 0.9rem;
  border-radius: 12px;
  background: rgba(139, 92, 246, 0.12);
  border: 1px solid rgba(139, 92, 246, 0.35);
}

@media (max-width: 400px) {
  .proyectos {
    grid-template-columns: 1fr;
  }
}
</style>
