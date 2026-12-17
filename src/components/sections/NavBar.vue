<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { mdiMenu, mdiClose } from '@mdi/js'
import IconSvg from '@/components/ui/IconSvg.vue'
import { navegacion } from '@/data/navegacion'
import { useActiveSection } from '@/composables/useActiveSection'

const abierto = ref(false)
const scrolled = ref(false)
const toggle = ref(null)
const activa = useActiveSection(navegacion.map((n) => n.id))

const onScroll = () => {
  scrolled.value = window.scrollY > 24
}
const onKey = (e) => {
  if (e.key === 'Escape' && abierto.value) {
    abierto.value = false
    toggle.value?.focus()
  }
}
const cerrar = () => {
  abierto.value = false
}

// Al abrir el menú móvil, el foco pasa al primer enlace del panel.
watch(abierto, (val) => {
  if (!val) return
  nextTick(() => {
    if (toggle.value && toggle.value.offsetParent !== null) {
      document.querySelector('#nav-menu a')?.focus()
    }
  })
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <header :class="['nav', { 'nav--scrolled': scrolled || abierto }]">
    <div class="nav__inner container">
      <a href="#inicio" class="nav__logo" @click="cerrar">SB<span>.</span></a>

      <button
        ref="toggle"
        class="nav__toggle"
        :aria-expanded="abierto"
        aria-controls="nav-menu"
        :aria-label="abierto ? 'Cerrar menú' : 'Abrir menú'"
        @click="abierto = !abierto"
      >
        <IconSvg :path="abierto ? mdiClose : mdiMenu" :size="26" />
      </button>

      <nav id="nav-menu" :class="['nav__menu', { 'nav__menu--open': abierto }]" aria-label="Principal">
        <a
          v-for="item in navegacion"
          :key="item.id"
          :href="`#${item.id}`"
          :class="['nav__link', { 'nav__link--active': activa === item.id }]"
          :aria-current="activa === item.id ? 'location' : undefined"
          @click="cerrar"
        >
          {{ item.titulo }}
        </a>
      </nav>
    </div>
    <div v-if="abierto" class="nav__backdrop" @click="cerrar"></div>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 50;
  height: var(--nav-h);
  transition: border-color 0.3s;
  border-bottom: 1px solid transparent;
}

/* El desenfoque va en un pseudo-elemento: si estuviera en .nav, el panel
   móvil (position: fixed) quedaría atrapado dentro de los 68px del header. */
.nav::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: rgba(7, 10, 24, 0.72);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  opacity: 0;
  transition: opacity 0.3s;
}

.nav--scrolled::before {
  opacity: 1;
}

.nav--scrolled {
  border-bottom-color: var(--glass-border);
}

.nav__inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav__logo {
  font-family: var(--font-title);
  font-weight: 700;
  font-size: 1.35rem;
  color: var(--text);
}

.nav__logo span {
  color: var(--cyan);
}

.nav__menu {
  display: flex;
  gap: 1.6rem;
}

.nav__link {
  position: relative;
  color: var(--text-muted);
  font-size: 0.92rem;
  font-weight: 500;
  padding: 0.25rem 0;
  transition: color 0.2s;
}

.nav__link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0;
  height: 2px;
  border-radius: 2px;
  background: var(--grad);
  transition: width 0.3s;
}

.nav__link:hover,
.nav__link--active {
  color: var(--text);
}

.nav__link:hover::after,
.nav__link--active::after {
  width: 100%;
}

.nav__toggle {
  display: none;
  background: none;
  border: 0;
  color: var(--text);
  cursor: pointer;
  padding: 0.4rem;
  z-index: 2;
}

.nav__backdrop {
  display: none;
}

@media (max-width: 960px) {
  .nav__toggle {
    display: inline-flex;
  }

  .nav__menu {
    position: fixed;
    top: 0;
    right: 0;
    height: 100vh;
    width: min(78vw, 320px);
    flex-direction: column;
    gap: 0.4rem;
    padding: calc(var(--nav-h) + 1rem) 1.75rem 2rem;
    background: rgba(11, 16, 32, 0.96);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-left: 1px solid var(--glass-border);
    transform: translateX(100%);
    visibility: hidden;
    transition: transform 0.35s ease, visibility 0s linear 0.35s;
    z-index: 1;
  }

  .nav__menu--open {
    transform: none;
    visibility: visible;
    transition: transform 0.35s ease, visibility 0s;
  }

  .nav__link {
    font-size: 1.1rem;
    padding: 0.7rem 0;
  }

  .nav__link::after {
    bottom: 4px;
  }

  .nav__backdrop {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    z-index: 0;
  }
}
</style>
