<script setup>
import { ref } from 'vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import GlassCard from '@/components/ui/GlassCard.vue'
import { conocimientos } from '@/data/conocimientos'
import { useReveal } from '@/composables/useReveal'

const root = ref(null)
useReveal(root, { stagger: 70 })
</script>

<template>
  <section id="conocimientos" ref="root" class="section section--alt">
    <div class="container">
      <SectionTitle numero="02" titulo="Conocimientos" />

      <!-- data-reveal va en el <li> y el hover en la tarjeta interior,
           para que sus transform/transition no se pisen -->
      <ul class="tecs">
        <li v-for="tec in conocimientos" :key="tec.nombre" data-reveal>
          <GlassCard class="tec">
            <span class="tec__logo">
              <img :src="tec.logo" alt="" loading="lazy" />
            </span>
            <span>{{ tec.nombre }}</span>
          </GlassCard>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.tecs {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1.25rem;
}

.tec {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9rem;
  padding: 1.75rem 1rem;
  height: 100%;
  font-weight: 500;
  transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
}

.tec__logo {
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
  transition: transform 0.3s;
}

.tec img {
  width: 48px;
  height: 48px;
  object-fit: contain;
}

@media (hover: hover) {
  .tec:hover {
    transform: translateY(-6px);
    border-color: rgba(34, 211, 238, 0.5);
    box-shadow: 0 14px 34px rgba(34, 211, 238, 0.15);
  }

  .tec:hover .tec__logo {
    transform: scale(1.08);
  }
}
</style>
