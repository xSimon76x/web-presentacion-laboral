<script setup>
import NavBar from '@/components/sections/NavBar.vue'
import Hero from '@/components/sections/Hero.vue'
import SobreMi from '@/components/sections/SobreMi.vue'
import Conocimientos from '@/components/sections/Conocimientos.vue'
import Historia from '@/components/sections/Historia.vue'
import Proyectos from '@/components/sections/Proyectos.vue'
import Intereses from '@/components/sections/Intereses.vue'
import Contacto from '@/components/sections/Contacto.vue'
import SiteFooter from '@/components/sections/SiteFooter.vue'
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
