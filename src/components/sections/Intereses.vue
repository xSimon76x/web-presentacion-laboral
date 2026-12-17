<script setup>
import { ref } from 'vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import GlassCard from '@/components/ui/GlassCard.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import { intereses } from '@/data/intereses'
import { useReveal } from '@/composables/useReveal'

const root = ref(null)
useReveal(root, { stagger: 120 })
</script>

<template>
  <section id="intereses" ref="root" class="section">
    <div class="container">
      <SectionTitle numero="05" titulo="Intereses" />

      <!-- data-reveal en el <li>, hover en la tarjeta interior -->
      <ul class="intereses">
        <li v-for="interes in intereses" :key="interes.id" data-reveal>
          <GlassCard class="interes">
            <span class="interes__icono"><IconSvg :path="interes.icono" :size="34" /></span>
            <h3 class="interes__titulo">{{ interes.titulo }}</h3>
            <p class="interes__desc">{{ interes.descripcion }}</p>
          </GlassCard>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.intereses {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.interes {
  height: 100%;
  padding: 2.25rem 1.75rem;
  text-align: center;
  transition: transform 0.3s, border-color 0.3s;
}

@media (hover: hover) {
  .interes:hover {
    transform: translateY(-6px);
    border-color: rgba(139, 92, 246, 0.5);
  }
}

.interes__icono {
  display: inline-grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border-radius: 20px;
  background: var(--grad);
  color: #fff;
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);
  transition: transform 0.4s;
}

@media (hover: hover) {
  .interes:hover .interes__icono {
    transform: rotate(-8deg) scale(1.1);
  }
}

.interes__titulo {
  margin: 1.25rem 0 0.75rem;
  font-size: 1.3rem;
}

.interes__desc {
  color: var(--text-muted);
  font-size: 0.95rem;
}

@media (max-width: 1100px) {
  .intereses {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .intereses {
    grid-template-columns: 1fr;
  }
}
</style>
