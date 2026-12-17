<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import TiltCard from '@/components/ui/TiltCard.vue'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import { historia } from '@/data/historia'
import { useReveal } from '@/composables/useReveal'
import { prefersReducedMotion } from '@/composables/useReducedMotion'

const root = ref(null)
const timeline = ref(null)
const progreso = ref(0)
useReveal(root, { stagger: 120 })

let pendiente = 0

function programar() {
  if (pendiente) return
  pendiente = requestAnimationFrame(() => {
    pendiente = 0
    actualizar()
  })
}

function actualizar() {
  const el = timeline.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const p = (window.innerHeight * 0.6 - r.top) / r.height
  progreso.value = Math.min(1, Math.max(0, p))
}

onMounted(() => {
  if (prefersReducedMotion()) {
    progreso.value = 1
    return
  }
  actualizar()
  window.addEventListener('scroll', programar, { passive: true })
  window.addEventListener('resize', actualizar)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(pendiente)
  window.removeEventListener('scroll', programar)
  window.removeEventListener('resize', actualizar)
})
</script>

<template>
  <section id="historia" ref="root" class="section">
    <div class="container">
      <SectionTitle numero="03" titulo="Mi historia" />

      <div ref="timeline" class="timeline" :style="{ '--progreso': progreso }">
        <span class="timeline__track" aria-hidden="true"><span class="timeline__fill"></span></span>

        <ol class="timeline__list">
          <li
            v-for="(hito, i) in historia"
            :key="hito.id"
            :class="['timeline__item', i % 2 ? 'timeline__item--right' : 'timeline__item--left']"
            data-reveal
          >
            <span class="timeline__dot" aria-hidden="true"></span>
            <TiltCard>
              <article class="hito">
                <img class="hito__img" :src="hito.imagen" alt="" loading="lazy" />
                <div class="hito__body">
                  <div class="hito__head">
                    <div>
                      <span class="hito__fecha">{{ hito.fecha }}</span>
                      <h3 class="hito__titulo">{{ hito.titulo }}</h3>
                      <p class="hito__sub">{{ hito.sub }}</p>
                    </div>
                    <img v-if="hito.logo" class="hito__logo" :src="hito.logo" :alt="`Logo ${hito.logoAlt}`" loading="lazy" />
                  </div>
                  <p class="hito__desc">{{ hito.descripcion }}</p>
                  <AppButton v-if="hito.enlace" :href="hito.enlace.url" variant="secondary" external class="hito__link">
                    <IconSvg :path="hito.enlace.icono" :size="18" /> {{ hito.enlace.texto }}
                  </AppButton>
                </div>
              </article>
            </TiltCard>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.timeline {
  position: relative;
}

.timeline__track {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 3px;
  transform: translateX(-50%);
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.08);
}

.timeline__fill {
  position: absolute;
  inset: 0;
  border-radius: 3px;
  background: linear-gradient(var(--violet), var(--cyan));
  transform: scaleY(var(--progreso, 0));
  transform-origin: top;
  box-shadow: 0 0 14px rgba(34, 211, 238, 0.5);
}

.timeline__list {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

.timeline__item {
  position: relative;
  width: 50%;
}

.timeline__item--left {
  padding-right: 3rem;
}

.timeline__item--right {
  margin-left: 50%;
  padding-left: 3rem;
}

.timeline__dot {
  position: absolute;
  top: 2rem;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--bg);
  border: 3px solid rgba(255, 255, 255, 0.25);
  transition: background 0.4s 0.3s, border-color 0.4s 0.3s, box-shadow 0.4s 0.3s;
}

.timeline__item--left .timeline__dot {
  right: -9px;
}

.timeline__item--right .timeline__dot {
  left: -9px;
}

.timeline__item.is-visible .timeline__dot {
  background: var(--cyan);
  border-color: rgba(34, 211, 238, 0.35);
  box-shadow: 0 0 0 5px rgba(34, 211, 238, 0.15), 0 0 18px var(--cyan);
}

.hito__img {
  width: 100%;
  height: 150px;
  object-fit: cover;
}

.hito__body {
  padding: 1.4rem 1.5rem 1.6rem;
}

.hito__head {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: flex-start;
}

.hito__fecha {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--cyan);
  text-transform: uppercase;
}

.hito__titulo {
  font-size: 1.2rem;
  margin-top: 0.35rem;
}

.hito__sub {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-top: 0.2rem;
}

.hito__logo {
  width: 48px;
  height: 48px;
  object-fit: contain;
  border-radius: 10px;
  background: #fff;
  padding: 4px;
  flex: none;
}

.hito__desc {
  margin-top: 1rem;
  font-size: 0.95rem;
  color: var(--text-muted);
  text-align: justify;
  hyphens: auto;
}

@media (max-width: 600px) {
  .hito__desc {
    text-align: left;
  }
}

.hito__link {
  margin-top: 1.25rem;
}

@media (max-width: 900px) {
  .timeline__track {
    left: 9px;
    transform: none;
  }

  .timeline__item,
  .timeline__item--left,
  .timeline__item--right {
    width: 100%;
    margin-left: 0;
    padding-left: 2.5rem;
    padding-right: 0;
  }

  .timeline__item--left .timeline__dot,
  .timeline__item--right .timeline__dot {
    left: 1px;
    right: auto;
  }
}
</style>
