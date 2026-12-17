<script setup>
import { mdiGithub } from '@mdi/js'
import AuroraBackground from '@/components/ui/AuroraBackground.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import GlassCard from '@/components/ui/GlassCard.vue'
import TiltCard from '@/components/ui/TiltCard.vue'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
</script>

<template>
  <div style="position: relative; min-height: 60vh">
    <AuroraBackground />
  </div>
  <main class="container section">
    <SectionTitle class="is-visible" numero="01" titulo="Vitrina" />
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem">
      <GlassCard style="padding: 2rem">GlassCard</GlassCard>
      <TiltCard><div style="padding: 2rem">TiltCard</div></TiltCard>
    </div>
    <p style="margin-top: 2rem; display: flex; gap: 1rem">
      <AppButton href="#" magnetic>Principal</AppButton>
      <AppButton variant="secondary"><IconSvg :path="mdiGithub" /> Secundario</AppButton>
    </p>
  </main>
</template>
