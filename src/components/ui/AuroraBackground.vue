<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion } from '@/composables/useReducedMotion'

const canvas = ref(null)
let ctx
let raf = 0
let stars = []
let resizeObserver
let visibilidad

function resize() {
  const c = canvas.value
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  c.width = c.clientWidth * dpr
  c.height = c.clientHeight * dpr
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}

function draw(t) {
  const c = canvas.value
  const w = c.clientWidth
  const h = c.clientHeight
  ctx.clearRect(0, 0, w, h)
  ctx.fillStyle = '#ffffff'
  for (const s of stars) {
    ctx.globalAlpha = 0.25 + 0.75 * Math.abs(Math.sin((t / 1000) * s.speed + s.phase))
    ctx.beginPath()
    ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

function loop(t) {
  draw(t)
  raf = requestAnimationFrame(loop)
}

function iniciar() {
  if (!raf) raf = requestAnimationFrame(loop)
}

function detener() {
  cancelAnimationFrame(raf)
  raf = 0
}

onMounted(() => {
  ctx = canvas.value.getContext('2d')
  stars = Array.from({ length: 110 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.3 + 0.3,
    phase: Math.random() * Math.PI * 2,
    speed: 0.5 + Math.random() * 1.5,
  }))
  const reduced = prefersReducedMotion()
  resize()
  resizeObserver = new ResizeObserver(() => {
    resize()
    if (reduced) draw(0)
  })
  resizeObserver.observe(canvas.value)
  if (reduced) draw(0)
  else if ('IntersectionObserver' in window) {
    // Solo animar mientras el canvas está en pantalla
    visibilidad = new IntersectionObserver(([e]) => (e.isIntersecting ? iniciar() : detener()))
    visibilidad.observe(canvas.value)
  } else iniciar()
})

onBeforeUnmount(() => {
  detener()
  visibilidad?.disconnect()
  resizeObserver?.disconnect()
})
</script>

<template>
  <div class="aurora" aria-hidden="true">
    <div class="aurora__blob aurora__blob--1"></div>
    <div class="aurora__blob aurora__blob--2"></div>
    <div class="aurora__blob aurora__blob--3"></div>
    <canvas ref="canvas" class="aurora__stars"></canvas>
  </div>
</template>

<style scoped>
.aurora {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.aurora::after {
  content: '';
  position: absolute;
  inset: auto 0 0 0;
  height: 30%;
  background: linear-gradient(transparent, var(--bg));
}

.aurora__blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  will-change: transform;
}

.aurora__blob--1 {
  width: 46vw;
  height: 46vw;
  top: -12%;
  left: -10%;
  background: var(--violet);
  opacity: 0.55;
  animation: aurora-1 16s ease-in-out infinite alternate;
}

.aurora__blob--2 {
  width: 40vw;
  height: 40vw;
  bottom: -18%;
  right: -8%;
  background: var(--cyan);
  opacity: 0.45;
  animation: aurora-2 18s ease-in-out infinite alternate;
}

.aurora__blob--3 {
  width: 24vw;
  height: 24vw;
  top: 12%;
  right: 22%;
  background: var(--pink);
  opacity: 0.3;
  animation: aurora-3 14s ease-in-out infinite alternate;
}

.aurora__stars {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

@keyframes aurora-1 {
  to { transform: translate(12vw, 8vh) scale(1.15); }
}

@keyframes aurora-2 {
  to { transform: translate(-10vw, -10vh) scale(1.1); }
}

@keyframes aurora-3 {
  to { transform: translate(-14vw, 14vh) scale(1.3); }
}
</style>
