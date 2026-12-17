<script setup>
import { onMounted } from 'vue'
import NavBar from '@/components/sections/NavBar.vue'
import Hero from '@/components/sections/Hero.vue'
import SobreMi from '@/components/sections/SobreMi.vue'
import Conocimientos from '@/components/sections/Conocimientos.vue'
import Historia from '@/components/sections/Historia.vue'
import Proyectos from '@/components/sections/Proyectos.vue'
import Intereses from '@/components/sections/Intereses.vue'
import Contacto from '@/components/sections/Contacto.vue'
import SiteFooter from '@/components/sections/SiteFooter.vue'

// Con un hash en la URL, esperar a las fuentes (cambian el alto) y recién entonces ir a la sección
onMounted(() => {
  if (!location.hash) return
  document.fonts.ready.then(() => {
    try {
      document.querySelector(location.hash)?.scrollIntoView()
    } catch {
      /* selector inválido: se ignora */
    }
  })
})
</script>

<template>
  <NavBar />
  <main>
    <Hero />
    <SobreMi />
    <Conocimientos />
    <Historia />
    <Proyectos />
    <Intereses />
    <Contacto />
  </main>
  <SiteFooter />
</template>
