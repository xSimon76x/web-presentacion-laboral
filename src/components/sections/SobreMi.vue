<script setup>
import { ref } from 'vue'
import { mdiEmail } from '@mdi/js'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import GlassCard from '@/components/ui/GlassCard.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import { perfil, redes } from '@/data/perfil'
import { useReveal } from '@/composables/useReveal'

const root = ref(null)
useReveal(root)
</script>

<template>
  <section id="sobre-mi" ref="root" class="section">
    <div class="container">
      <SectionTitle numero="01" titulo="Sobre mí" />

      <div class="sobre">
        <GlassCard class="sobre__card" data-reveal>
          <img class="sobre__foto" :src="perfil.foto" :alt="`Foto de ${perfil.nombreCompleto}`" loading="lazy" />
          <h3 class="sobre__nombre">{{ perfil.nombreCompleto }}</h3>
          <a class="sobre__correo" :href="`mailto:${perfil.correo}`">
            <IconSvg :path="mdiEmail" :size="18" /> {{ perfil.correo }}
          </a>
          <ul class="sobre__redes">
            <li v-for="red in redes" :key="red.nombre">
              <a
                class="sobre__red"
                :href="red.url"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="red.nombre"
                :title="red.nombre"
              >
                <IconSvg :path="red.icono" />
              </a>
            </li>
          </ul>
        </GlassCard>

        <p class="sobre__texto" data-reveal>{{ perfil.presentacion }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sobre {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 3.5rem;
  align-items: center;
}

.sobre__card {
  padding: 2.25rem 1.75rem;
  text-align: center;
}

.sobre__foto {
  width: 112px;
  height: 112px;
  margin: 0 auto 1.25rem;
  border-radius: 50%;
  object-fit: cover;
  padding: 3px;
  background: var(--grad);
}

.sobre__nombre {
  font-size: 1.3rem;
  font-weight: 700;
}

.sobre__correo {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.6rem;
  font-size: 0.9rem;
  word-break: break-all;
}

.sobre__redes {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.sobre__red {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  color: var(--text);
  border: 1px solid var(--glass-border);
  background: rgba(255, 255, 255, 0.04);
  transition: transform 0.2s, background 0.3s, border-color 0.3s, box-shadow 0.3s;
}

@media (hover: hover) {
  .sobre__red:hover {
    transform: translateY(-3px);
    background: var(--grad);
    border-color: transparent;
    box-shadow: 0 8px 24px rgba(139, 92, 246, 0.45);
  }
}

.sobre__texto {
  font-size: 1.12rem;
  line-height: 1.85;
  color: var(--text-muted);
  text-align: justify;
  hyphens: auto;
}

@media (max-width: 600px) {
  .sobre__texto {
    text-align: left;
  }
}

@media (max-width: 900px) {
  .sobre {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .sobre__texto {
    font-size: 1rem;
  }
}
</style>
