<script setup>
import { computed } from 'vue'
import { etiquetaCorta, medidasNodo } from '@/grafo/medidas'

const props = defineProps({
  nodo: { type: Object, required: true },
  x: { type: Number, required: true },
  y: { type: Number, required: true },
  foto: { type: String, default: '' },
  atenuado: { type: Boolean, default: false },
  seleccionado: { type: Boolean, default: false },
  expandido: { type: Boolean, default: false },
  expandible: { type: Boolean, default: false },
})
const emit = defineEmits(['activar'])

const TIPO_LEGIBLE = {
  centro: 'Perfil',
  seccion: 'Sección',
  proyecto: 'Proyecto',
  hito: 'Hito',
  tecnologia: 'Tecnología',
  interes: 'Interés',
}

const m = computed(() => medidasNodo(props.nodo))
const texto = computed(() => etiquetaCorta(props.nodo.etiqueta))
const conLogo = computed(() => props.nodo.tipo === 'tecnologia' && !!props.nodo.datos.logo)
const etiquetaAria = computed(() => `${TIPO_LEGIBLE[props.nodo.tipo]}: ${props.nodo.etiqueta}`)

function teclado(e) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    emit('activar')
  }
}
</script>

<template>
  <g
    :data-nodo="nodo.id"
    :class="[
      'nodo',
      `nodo--${nodo.tipo}`,
      { 'nodo--atenuado': atenuado, 'nodo--seleccionado': seleccionado, 'nodo--expandido': expandido },
    ]"
    :transform="`translate(${x} ${y})`"
    role="button"
    tabindex="0"
    :aria-label="etiquetaAria"
    :aria-expanded="expandible ? String(expandido) : undefined"
    @click="emit('activar')"
    @keydown="teclado"
  >
    <title>{{ nodo.etiqueta }}</title>

    <template v-if="nodo.tipo === 'centro'">
      <circle class="nodo__halo" r="60" />
      <circle class="nodo__anillo" r="49" />
      <image
        :href="foto"
        x="-45"
        y="-45"
        width="90"
        height="90"
        clip-path="url(#recorte-foto)"
        preserveAspectRatio="xMidYMid slice"
      />
      <text class="nodo__texto" y="78" text-anchor="middle">{{ texto }}</text>
    </template>

    <template v-else>
      <rect
        class="nodo__forma"
        :x="-m.ancho / 2"
        :y="-m.alto / 2"
        :width="m.ancho"
        :height="m.alto"
        :rx="m.alto / 2"
      />
      <template v-if="conLogo">
        <circle class="nodo__logo-fondo" :cx="-m.ancho / 2 + m.alto / 2" cy="0" :r="m.alto / 2 - 4" />
        <image :href="nodo.datos.logo" :x="-m.ancho / 2 + m.alto / 2 - 9" y="-9" width="18" height="18" />
      </template>
      <text
        class="nodo__texto"
        :x="conLogo ? m.alto / 2 : 0"
        y="0"
        text-anchor="middle"
        dominant-baseline="central"
      >{{ texto }}</text>
      <g v-if="expandible" :transform="`translate(${m.ancho / 2 - 4} ${-m.alto / 2 + 4})`">
        <circle class="nodo__signo-fondo" r="9" />
        <text class="nodo__signo" text-anchor="middle" dominant-baseline="central">{{ expandido ? '−' : '+' }}</text>
      </g>
    </template>
  </g>
</template>

<style scoped>
.nodo {
  cursor: pointer;
  outline: none;
  transition: opacity 0.3s;
}

.nodo--seccion { --c: var(--c-seccion); }
.nodo--proyecto { --c: var(--c-proyecto); }
.nodo--hito { --c: var(--c-hito); }
.nodo--tecnologia { --c: var(--c-tecnologia); }
.nodo--interes { --c: var(--c-interes); }

.nodo--atenuado {
  opacity: 0.28;
}

.nodo__forma {
  fill: rgba(12, 9, 32, 0.85);
  stroke: var(--c);
  stroke-width: 1.5;
  filter: drop-shadow(0 0 6px var(--c));
  transition: stroke-width 0.2s, filter 0.2s;
}

@media (hover: hover) {
  .nodo:hover .nodo__forma {
    stroke-width: 2.5;
    filter: drop-shadow(0 0 14px var(--c));
  }
}

.nodo--seleccionado .nodo__forma,
.nodo--expandido .nodo__forma {
  stroke-width: 2.5;
  filter: drop-shadow(0 0 14px var(--c));
}

.nodo:focus-visible .nodo__forma,
.nodo--centro:focus-visible .nodo__anillo {
  stroke: #fff;
  stroke-width: 3;
}

.nodo__texto {
  fill: #f1edff;
  font: 600 13px var(--font-body);
  pointer-events: none;
  user-select: none;
}

.nodo--seccion .nodo__texto {
  font: 700 15px var(--font-title);
}

.nodo--centro .nodo__texto {
  font: 700 17px var(--font-title);
}

.nodo__anillo {
  fill: none;
  stroke: url(#grad-centro);
  stroke-width: 4;
}

.nodo__halo {
  fill: none;
  stroke: rgba(139, 92, 246, 0.55);
  stroke-width: 2;
  transform-box: fill-box;
  transform-origin: center;
  animation: latido 3s ease-in-out infinite;
}

.nodo__logo-fondo {
  fill: rgba(255, 255, 255, 0.92);
}

.nodo__signo-fondo {
  fill: var(--c);
}

.nodo__signo {
  fill: #05030f;
  font: 800 13px var(--font-body);
  pointer-events: none;
}

@keyframes latido {
  50% {
    transform: scale(1.08);
    opacity: 0.45;
  }
}
</style>
