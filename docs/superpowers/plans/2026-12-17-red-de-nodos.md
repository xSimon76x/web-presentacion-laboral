# Red de nodos — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convertir el portafolio (rama `rediseno-red-nodos`) en un grafo de conocimiento interactivo 2D: Simón al centro, secciones como nodos que se expanden en proyectos / hitos / tecnologías / intereses, paneles de detalle y una "Vista lista" de lectura.

**Architecture:** Los datos de `src/data/*` se transforman con una función pura (`construirGrafo`) en `{ nodos, enlaces, porId }`. Funciones puras de estado (`estado.js`) deciden qué se ve, qué se atenúa y qué pasa al hacer clic. Un composable envuelve `d3-force` (posiciones) y otro maneja pan/zoom; Vue renderiza el SVG, los paneles y la vista lista.

**Tech Stack:** Vue 3.5 (`<script setup>`), Vite 8, Vitest 5, `d3-force` 3, `@mdi/js`, `@emailjs/browser` 5, CSS propio.

**Spec:** `docs/superpowers/specs/2026-12-17-red-de-nodos-design.md`

## Global Constraints

- Rama `rediseno-red-nodos`. No cambiar de rama ni tocar `master` ni `rediseno-aurora`.
- Textos del contenido verbatim desde `src/data/*` (incluido "Javacript"). Solo se permite texto nuevo de interfaz (botones, ayudas, títulos de panel).
- Única dependencia nueva: `d3-force`. No agregar otras.
- Colores por tipo de nodo: centro degradado `#8b5cf6 → #22d3ee`; sección `#a78bfa`; proyecto `#22d3ee`; hito `#fbbf24`; tecnología `#f472b6`; interés `#34d399`.
- Ids de nodo: `centro`, `seccion:<id-navegacion>`, `proyecto:<id>`, `hito:<id>`, `tecnologia:<clave-normalizada>`, `interes:<id>`.
- Panel: a la derecha (ancho 420 px) en pantallas ≥ 900 px; hoja inferior de 75vh en pantallas menores.
- `prefers-reduced-motion`: sin flotación ni animación de brote; posiciones calculadas de una vez; texto tipeado aparece completo.
- Accesibilidad: nodos con `role="button"`, `tabindex="0"`, `aria-label`; Enter/Espacio activa; Esc cierra panel y luego colapsa sección; panel `role="dialog"` con `aria-labelledby`; el foco vuelve al nodo al cerrar.
- Nunca enviar un correo real por EmailJS durante pruebas.
- Mensajes de commit en español, terminando con la línea `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- `npm test` y `npm run build` (sin advertencias) deben pasar al final de cada tarea.

## Estructura de archivos

| Archivo | Responsabilidad |
|---|---|
| `src/grafo/construirGrafo.js` | Datos → `{ nodos, enlaces, porId }`; `normalizarTecnologia` |
| `src/grafo/datos.js` | Instancia `grafo` con los datos reales |
| `src/grafo/estado.js` | Reglas puras: visibles, en foco, resaltado, `alActivar`, `alEscape` |
| `src/grafo/medidas.js` | Tamaño de cada nodo y etiqueta corta |
| `src/grafo/useSimulacion.js` | `d3-force`: posiciones reactivas, arrastre, flotación |
| `src/grafo/usePanZoom.js` | Pan, zoom (rueda / pellizco), recentrar, coordenadas |
| `src/components/red/RedNodos.vue` | SVG del grafo, enlaces, eventos de puntero |
| `src/components/red/NodoRed.vue` | Dibujo de un nodo |
| `src/components/red/BarraSuperior.vue` | Logo, Recentrar, Vista lista |
| `src/components/red/IntroCentro.vue` | Saludo, frase tipeada, rol, ayuda |
| `src/components/red/PanelDetalle.vue` | Contenedor dialog (lado / hoja inferior) |
| `src/components/red/paneles/*.vue` | Contenido por tipo (perfil, proyecto, hito, tecnología, interés, contacto) + pie |
| `src/components/red/VistaLista.vue` | Vista de lectura |
| `src/styles/paneles.css` | Estilos compartidos de paneles (`.pn-*`) |
| `src/App.vue` | Orquesta estado, vista, teclado global |

---

### Task 1: Base de la rama

**Files:**
- Modify: `package.json` (vía npm)
- Delete: `src/components/sections/` (todos), `src/components/ui/GlassCard.vue`, `src/components/ui/TiltCard.vue`, `src/components/ui/SectionTitle.vue`, `src/composables/useTilt.js`, `src/composables/useReveal.js`, `src/composables/useActiveSection.js`, `src/composables/useCursorGlow.js`
- Modify: `src/App.vue`, `src/styles/tokens.css`, `src/data/footer.js`, `tests/data.test.js`

**Interfaces:**
- Produces: tokens CSS `--c-seccion`, `--c-proyecto`, `--c-hito`, `--c-tecnologia`, `--c-interes`, `--bar-h`; `App.vue` con fondo fijo `AuroraBackground`.

- [ ] **Step 1: Instalar d3-force**

Run: `npm install d3-force@^3`
Expected: `package.json` gana `"d3-force": "^3.x.x"` en `dependencies`.

- [ ] **Step 2: Eliminar componentes de Aurora sin uso**

```bash
git rm -q src/components/sections/*.vue src/components/ui/GlassCard.vue src/components/ui/TiltCard.vue src/components/ui/SectionTitle.vue src/composables/useTilt.js src/composables/useReveal.js src/composables/useActiveSection.js src/composables/useCursorGlow.js
```

- [ ] **Step 3: Reemplazar `src/App.vue`**

```vue
<script setup>
import AuroraBackground from '@/components/ui/AuroraBackground.vue'
</script>

<template>
  <div class="fondo" aria-hidden="true"><AuroraBackground /></div>
  <main class="app app--red"></main>
</template>

<style scoped>
.fondo {
  position: fixed;
  inset: 0;
  z-index: 0;
}

.app {
  position: relative;
  z-index: 1;
}

.app--red {
  position: fixed;
  inset: 0;
  overflow: hidden;
}
</style>
```

- [ ] **Step 4: Agregar tokens en `src/styles/tokens.css`** (dentro de `:root`, después de `--container`)

```css
  --bar-h: 60px;
  --c-seccion: #a78bfa;
  --c-proyecto: #22d3ee;
  --c-hito: #fbbf24;
  --c-tecnologia: #f472b6;
  --c-interes: #34d399;
```

- [ ] **Step 5: Actualizar créditos en `src/data/footer.js`**

Cambiar `tecnologiasUsadas: ['Vue 3', 'Vite'],` por:

```js
  tecnologiasUsadas: ['Vue 3', 'Vite', 'd3-force'],
```

y en `tests/data.test.js` cambiar `expect(footer.tecnologiasUsadas).toEqual(['Vue 3', 'Vite'])` por:

```js
    expect(footer.tecnologiasUsadas).toEqual(['Vue 3', 'Vite', 'd3-force'])
```

- [ ] **Step 6: Verificar**

Run: `npm test` → 27 passed. Run: `npm run build` → built, sin advertencias.

- [ ] **Step 7: Commit**

```bash
git add -A package.json package-lock.json src tests
git commit -m "chore: base de la versión Red de nodos (d3-force, limpieza de Aurora)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: Construir el grafo (TDD)

**Files:**
- Create: `src/grafo/construirGrafo.js`, `src/grafo/datos.js`
- Test: `tests/grafo.test.js`

**Interfaces:**
- Produces:
  - `normalizarTecnologia(nombre: string): string`
  - `construirGrafo({ navegacion, perfil, conocimientos, historia, proyectos, intereses }) → { nodos: Nodo[], enlaces: Enlace[], porId: Map<string, Nodo> }`
  - `Nodo = { id, tipo: 'centro'|'seccion'|'proyecto'|'hito'|'tecnologia'|'interes', etiqueta, padre: string|null, datos }`; para `tecnologia`, `datos = { nombre, logo, enConocimientos }`; para el resto, `datos` es el objeto original de `src/data`.
  - `Enlace = { id: 'desde->hasta', desde, hasta, tipo: 'estructura'|'usa' }`
  - `grafo` (export de `src/grafo/datos.js`) con los datos reales.

- [ ] **Step 1: Escribir la prueba `tests/grafo.test.js`**

```js
import { describe, it, expect } from 'vitest'
import { construirGrafo, normalizarTecnologia } from '@/grafo/construirGrafo'
import { grafo } from '@/grafo/datos'
import { proyectos } from '@/data/proyectos'

const porTipo = (tipo) => grafo.nodos.filter((n) => n.tipo === tipo)

describe('normalizarTecnologia', () => {
  it('unifica variantes del mismo nombre', () => {
    expect(normalizarTecnologia('Javacript')).toBe('javascript')
    expect(normalizarTecnologia('JavaScript')).toBe('javascript')
    expect(normalizarTecnologia('React JS')).toBe('react')
    expect(normalizarTecnologia('Bulma Css')).toBe('bulma')
    expect(normalizarTecnologia('SQL Server')).toBe('sqlserver')
    expect(normalizarTecnologia('PostgreSQL')).toBe('postgresql')
  })
})

describe('construirGrafo con los datos reales', () => {
  it('tiene la cantidad esperada de nodos por tipo', () => {
    expect(porTipo('centro')).toHaveLength(1)
    expect(porTipo('seccion').map((n) => n.etiqueta)).toEqual([
      'Sobre mí', 'Conocimientos', 'Mi historia', 'Proyectos', 'Intereses', 'Contacto',
    ])
    expect(porTipo('proyecto')).toHaveLength(6)
    expect(porTipo('hito')).toHaveLength(7)
    expect(porTipo('interes')).toHaveLength(4)
    expect(porTipo('tecnologia')).toHaveLength(15)
  })

  it('los ids de nodos y enlaces son únicos y porId los indexa', () => {
    const ids = grafo.nodos.map((n) => n.id)
    expect(new Set(ids).size).toBe(ids.length)
    const idsEnlaces = grafo.enlaces.map((e) => e.id)
    expect(new Set(idsEnlaces).size).toBe(idsEnlaces.length)
    expect(grafo.porId.size).toBe(ids.length)
  })

  it('todos los enlaces apuntan a nodos existentes', () => {
    for (const e of grafo.enlaces) {
      expect(grafo.porId.has(e.desde)).toBe(true)
      expect(grafo.porId.has(e.hasta)).toBe(true)
    }
  })

  it('JavaScript es un solo nodo con la etiqueta de Conocimientos', () => {
    const js = grafo.porId.get('tecnologia:javascript')
    expect(js.etiqueta).toBe('Javacript')
    expect(js.datos.enConocimientos).toBe(true)
    expect(js.padre).toBe('seccion:conocimientos')
  })

  it('las tecnologías que solo están en proyectos no cuelgan de Conocimientos', () => {
    for (const clave of ['typescript', 'bootstrap', 'phaser']) {
      const n = grafo.porId.get(`tecnologia:${clave}`)
      expect(n.datos.enConocimientos).toBe(false)
      expect(n.padre).toBeNull()
      expect(grafo.enlaces.some((e) => e.tipo === 'estructura' && e.hasta === n.id)).toBe(false)
    }
  })

  it('cada proyecto se enlaza con todas sus tecnologías', () => {
    for (const p of proyectos) {
      const usa = grafo.enlaces
        .filter((e) => e.tipo === 'usa' && e.desde === `proyecto:${p.id}`)
        .map((e) => e.hasta)
        .sort()
      const esperadas = p.tecnologias.map((t) => `tecnologia:${normalizarTecnologia(t.nombre)}`).sort()
      expect(usa).toEqual(esperadas)
    }
  })

  it('Sobre mí y Contacto no tienen hijos', () => {
    expect(grafo.nodos.some((n) => n.padre === 'seccion:sobre-mi' || n.padre === 'seccion:contacto')).toBe(false)
  })
})

describe('construirGrafo con datos mínimos', () => {
  it('arma nodos en orden y reutiliza la etiqueta de Conocimientos', () => {
    const g = construirGrafo({
      navegacion: [
        { id: 'inicio', titulo: 'Inicio' },
        { id: 'conocimientos', titulo: 'Conocimientos' },
        { id: 'proyectos', titulo: 'Proyectos' },
      ],
      perfil: { nombreDestacado: 'Ana' },
      conocimientos: [{ nombre: 'JS', logo: 'a.png' }],
      historia: [],
      intereses: [],
      proyectos: [{ id: 1, titulo: 'P', tecnologias: [{ nombre: 'JavaScript', logo: 'b.png' }] }],
    })
    expect(g.nodos.map((n) => n.id)).toEqual([
      'centro', 'seccion:conocimientos', 'seccion:proyectos', 'proyecto:1', 'tecnologia:javascript',
    ])
    expect(g.porId.get('centro').etiqueta).toBe('Ana')
    expect(g.porId.get('tecnologia:javascript').etiqueta).toBe('JS')
    expect(g.enlaces.map((e) => `${e.tipo}:${e.id}`)).toEqual([
      'estructura:centro->seccion:conocimientos',
      'estructura:centro->seccion:proyectos',
      'estructura:seccion:proyectos->proyecto:1',
      'estructura:seccion:conocimientos->tecnologia:javascript',
      'usa:proyecto:1->tecnologia:javascript',
    ])
  })
})
```

- [ ] **Step 2: Ejecutar y ver que falla**

Run: `npx vitest run tests/grafo.test.js`
Expected: FAIL — no se puede resolver `@/grafo/construirGrafo`.

- [ ] **Step 3: Crear `src/grafo/construirGrafo.js`**

```js
// Convierte el contenido de src/data en un grafo de nodos y enlaces.
const ALIAS = {
  javacript: 'javascript',
  js: 'javascript',
  reactjs: 'react',
  vuejs: 'vue',
  bulmacss: 'bulma',
}

const SECCION_DE = {
  proyecto: 'seccion:proyectos',
  hito: 'seccion:historia',
  interes: 'seccion:intereses',
}

export function normalizarTecnologia(nombre) {
  const base = nombre
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[\s.\-_]/g, '')
  return ALIAS[base] ?? base
}

export function construirGrafo({ navegacion, perfil, conocimientos, historia, proyectos, intereses }) {
  const nodos = []
  const enlaces = []
  const porId = new Map()

  const agregar = (nodo) => {
    nodos.push(nodo)
    porId.set(nodo.id, nodo)
  }
  const enlazar = (desde, hasta, tipo) => enlaces.push({ id: `${desde}->${hasta}`, desde, hasta, tipo })

  agregar({ id: 'centro', tipo: 'centro', etiqueta: perfil.nombreDestacado, padre: null, datos: perfil })

  for (const s of navegacion.filter((n) => n.id !== 'inicio')) {
    const id = `seccion:${s.id}`
    agregar({ id, tipo: 'seccion', etiqueta: s.titulo, padre: 'centro', datos: s })
    enlazar('centro', id, 'estructura')
  }

  const hijo = (tipo, id, etiqueta, datos) => {
    const padre = SECCION_DE[tipo]
    agregar({ id, tipo, etiqueta, padre, datos })
    enlazar(padre, id, 'estructura')
  }
  proyectos.forEach((p) => hijo('proyecto', `proyecto:${p.id}`, p.titulo, p))
  historia.forEach((h) => hijo('hito', `hito:${h.id}`, h.titulo, h))
  intereses.forEach((i) => hijo('interes', `interes:${i.id}`, i.titulo, i))

  for (const c of conocimientos) {
    const id = `tecnologia:${normalizarTecnologia(c.nombre)}`
    if (porId.has(id)) continue
    agregar({
      id,
      tipo: 'tecnologia',
      etiqueta: c.nombre,
      padre: 'seccion:conocimientos',
      datos: { nombre: c.nombre, logo: c.logo, enConocimientos: true },
    })
    enlazar('seccion:conocimientos', id, 'estructura')
  }

  for (const p of proyectos) {
    for (const t of p.tecnologias) {
      const id = `tecnologia:${normalizarTecnologia(t.nombre)}`
      if (!porId.has(id)) {
        agregar({
          id,
          tipo: 'tecnologia',
          etiqueta: t.nombre,
          padre: null,
          datos: { nombre: t.nombre, logo: t.logo, enConocimientos: false },
        })
      }
      enlazar(`proyecto:${p.id}`, id, 'usa')
    }
  }

  return { nodos, enlaces, porId }
}
```

- [ ] **Step 4: Crear `src/grafo/datos.js`**

```js
import { navegacion } from '@/data/navegacion'
import { perfil } from '@/data/perfil'
import { conocimientos } from '@/data/conocimientos'
import { historia } from '@/data/historia'
import { proyectos } from '@/data/proyectos'
import { intereses } from '@/data/intereses'
import { construirGrafo } from './construirGrafo'

export const grafo = construirGrafo({ navegacion, perfil, conocimientos, historia, proyectos, intereses })
```

- [ ] **Step 5: Ejecutar las pruebas**

Run: `npx vitest run tests/grafo.test.js` → PASS (9 tests). Run: `npm test` → 36 passed.

- [ ] **Step 6: Commit**

```bash
git add src/grafo tests/grafo.test.js
git commit -m "feat: construir el grafo de conocimiento a partir de los datos

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 3: Reglas de estado (TDD)

**Files:**
- Create: `src/grafo/estado.js`
- Test: `tests/estado.test.js`

**Interfaces:**
- Consumes: `grafo` (`src/grafo/datos.js`), forma `{ nodos, enlaces, porId }` de la Task 2.
- Produces (todas puras):
  - `hijosDe(grafo, id): Nodo[]` — nodos con `padre === id`
  - `tieneHijos(grafo, id): boolean`
  - `conectadosPorUso(grafo, id): Set<string>` — vecinos por enlaces `usa`
  - `idsVisibles(grafo, { expandida, seleccion }): Set<string>`
  - `idsEnFoco(grafo, { expandida, seleccion }): Set<string> | null` (`null` = nada atenuado)
  - `enlaceResaltado(enlace, seleccion): boolean`
  - `alActivar(grafo, estado, id): { expandida, seleccion }`
  - `alEscape(estado): { expandida, seleccion }`
  - `estado = { expandida: string|null, seleccion: string|null }`

- [ ] **Step 1: Escribir la prueba `tests/estado.test.js`**

```js
import { describe, it, expect } from 'vitest'
import { grafo } from '@/grafo/datos'
import {
  hijosDe, tieneHijos, conectadosPorUso, idsVisibles, idsEnFoco, enlaceResaltado, alActivar, alEscape,
} from '@/grafo/estado'

const vacio = { expandida: null, seleccion: null }

describe('hijos', () => {
  it('Proyectos tiene 6 hijos; Sobre mí ninguno', () => {
    expect(hijosDe(grafo, 'seccion:proyectos')).toHaveLength(6)
    expect(tieneHijos(grafo, 'seccion:proyectos')).toBe(true)
    expect(tieneHijos(grafo, 'seccion:sobre-mi')).toBe(false)
  })

  it('conectadosPorUso funciona en ambos sentidos', () => {
    const finnflow = 'proyecto:6'
    expect([...conectadosPorUso(grafo, finnflow)].sort()).toEqual([
      'tecnologia:django', 'tecnologia:postgresql', 'tecnologia:react', 'tecnologia:typescript',
    ])
    expect(conectadosPorUso(grafo, 'tecnologia:react').has('proyecto:6')).toBe(true)
  })
})

describe('idsVisibles', () => {
  it('sin expansión: centro y 6 secciones', () => {
    expect(idsVisibles(grafo, vacio).size).toBe(7)
  })

  it('con Proyectos expandida suma sus 6 proyectos', () => {
    const v = idsVisibles(grafo, { expandida: 'seccion:proyectos', seleccion: null })
    expect(v.size).toBe(13)
    expect(v.has('proyecto:6')).toBe(true)
  })

  it('al seleccionar un proyecto aparecen sus tecnologías', () => {
    const v = idsVisibles(grafo, { expandida: 'seccion:proyectos', seleccion: 'proyecto:6' })
    expect(v.has('tecnologia:typescript')).toBe(true)
    expect(v.has('tecnologia:react')).toBe(true)
  })

  it('al seleccionar una tecnología aparecen los proyectos que la usan', () => {
    const v = idsVisibles(grafo, { expandida: 'seccion:conocimientos', seleccion: 'tecnologia:react' })
    expect(v.has('proyecto:6')).toBe(true)
    expect(v.has('proyecto:4')).toBe(true)
  })
})

describe('idsEnFoco y enlaceResaltado', () => {
  it('sin expansión ni selección no atenúa nada', () => {
    expect(idsEnFoco(grafo, vacio)).toBeNull()
  })

  it('con Proyectos expandida enfoca centro, sección e hijos', () => {
    const f = idsEnFoco(grafo, { expandida: 'seccion:proyectos', seleccion: null })
    expect(f.has('centro')).toBe(true)
    expect(f.has('seccion:proyectos')).toBe(true)
    expect(f.has('proyecto:1')).toBe(true)
    expect(f.has('seccion:historia')).toBe(false)
  })

  it('resalta solo enlaces usa de la selección', () => {
    const usa = { desde: 'proyecto:6', hasta: 'tecnologia:react', tipo: 'usa' }
    const estructura = { desde: 'seccion:proyectos', hasta: 'proyecto:6', tipo: 'estructura' }
    expect(enlaceResaltado(usa, 'proyecto:6')).toBe(true)
    expect(enlaceResaltado(usa, 'tecnologia:react')).toBe(true)
    expect(enlaceResaltado(usa, null)).toBe(false)
    expect(enlaceResaltado(estructura, 'proyecto:6')).toBe(false)
  })
})

describe('alActivar y alEscape', () => {
  it('una sección con hijos se expande y se colapsa', () => {
    const a = alActivar(grafo, vacio, 'seccion:proyectos')
    expect(a).toEqual({ expandida: 'seccion:proyectos', seleccion: null })
    expect(alActivar(grafo, a, 'seccion:proyectos')).toEqual(vacio)
  })

  it('Sobre mí, Contacto y el centro abren panel sin expandir', () => {
    const e = { expandida: 'seccion:proyectos', seleccion: null }
    expect(alActivar(grafo, e, 'seccion:sobre-mi')).toEqual({ expandida: null, seleccion: 'seccion:sobre-mi' })
    expect(alActivar(grafo, vacio, 'centro')).toEqual({ expandida: null, seleccion: 'centro' })
  })

  it('un hijo abre su panel y deja expandida a su sección', () => {
    expect(alActivar(grafo, vacio, 'proyecto:6')).toEqual({ expandida: 'seccion:proyectos', seleccion: 'proyecto:6' })
  })

  it('una tecnología sin sección mantiene la expansión actual', () => {
    const e = { expandida: 'seccion:proyectos', seleccion: 'proyecto:6' }
    expect(alActivar(grafo, e, 'tecnologia:typescript')).toEqual({
      expandida: 'seccion:proyectos', seleccion: 'tecnologia:typescript',
    })
  })

  it('un id desconocido no cambia el estado', () => {
    expect(alActivar(grafo, vacio, 'nada')).toBe(vacio)
  })

  it('Escape cierra primero el panel y luego colapsa', () => {
    const e = { expandida: 'seccion:proyectos', seleccion: 'proyecto:6' }
    const paso1 = alEscape(e)
    expect(paso1).toEqual({ expandida: 'seccion:proyectos', seleccion: null })
    expect(alEscape(paso1)).toEqual(vacio)
    expect(alEscape(vacio)).toBe(vacio)
  })
})
```

- [ ] **Step 2: Ejecutar y ver que falla**

Run: `npx vitest run tests/estado.test.js`
Expected: FAIL — no se puede resolver `@/grafo/estado`.

- [ ] **Step 3: Crear `src/grafo/estado.js`**

```js
// Reglas puras: qué nodos se ven, cuáles se atenúan y qué pasa al activar uno.
export function hijosDe(grafo, id) {
  return grafo.nodos.filter((n) => n.padre === id)
}

export function tieneHijos(grafo, id) {
  return grafo.nodos.some((n) => n.padre === id)
}

export function conectadosPorUso(grafo, id) {
  const ids = new Set()
  for (const e of grafo.enlaces) {
    if (e.tipo !== 'usa') continue
    if (e.desde === id) ids.add(e.hasta)
    if (e.hasta === id) ids.add(e.desde)
  }
  return ids
}

export function idsVisibles(grafo, { expandida = null, seleccion = null } = {}) {
  const ids = new Set(grafo.nodos.filter((n) => n.tipo === 'centro' || n.tipo === 'seccion').map((n) => n.id))
  if (expandida) hijosDe(grafo, expandida).forEach((n) => ids.add(n.id))
  if (seleccion && grafo.porId.has(seleccion)) {
    ids.add(seleccion)
    conectadosPorUso(grafo, seleccion).forEach((id) => ids.add(id))
  }
  return ids
}

export function idsEnFoco(grafo, { expandida = null, seleccion = null } = {}) {
  if (!expandida && !seleccion) return null
  const ids = new Set(['centro'])
  if (expandida) {
    ids.add(expandida)
    hijosDe(grafo, expandida).forEach((n) => ids.add(n.id))
  }
  if (seleccion) {
    ids.add(seleccion)
    conectadosPorUso(grafo, seleccion).forEach((id) => ids.add(id))
  }
  return ids
}

export function enlaceResaltado(enlace, seleccion) {
  return enlace.tipo === 'usa' && !!seleccion && (enlace.desde === seleccion || enlace.hasta === seleccion)
}

export function alActivar(grafo, estado, id) {
  const nodo = grafo.porId.get(id)
  if (!nodo) return estado
  if (nodo.tipo === 'seccion' && tieneHijos(grafo, id)) {
    return { expandida: estado.expandida === id ? null : id, seleccion: null }
  }
  if (nodo.tipo === 'centro' || nodo.tipo === 'seccion') {
    return { expandida: null, seleccion: id }
  }
  return { expandida: nodo.padre ?? estado.expandida, seleccion: id }
}

export function alEscape(estado) {
  if (estado.seleccion) return { expandida: estado.expandida, seleccion: null }
  if (estado.expandida) return { expandida: null, seleccion: null }
  return estado
}
```

- [ ] **Step 4: Ejecutar las pruebas**

Run: `npx vitest run tests/estado.test.js` → PASS (15 tests). Run: `npm test` → 51 passed.

- [ ] **Step 5: Commit**

```bash
git add src/grafo/estado.js tests/estado.test.js
git commit -m "feat: reglas de visibilidad, foco y activación del grafo

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 4: Red de nodos en SVG (simulación, pan/zoom, arrastre, teclado)

**Files:**
- Create: `src/grafo/medidas.js`, `src/grafo/useSimulacion.js`, `src/grafo/usePanZoom.js`, `src/components/red/NodoRed.vue`, `src/components/red/RedNodos.vue`
- Modify: `src/App.vue`
- Test: `tests/medidas.test.js`

**Interfaces:**
- Consumes: `grafo`, `idsVisibles`, `idsEnFoco`, `enlaceResaltado`, `tieneHijos`, `alActivar`, `alEscape` (Tasks 2–3); `prefersReducedMotion` (`src/composables/useReducedMotion.js`); `perfil.foto`.
- Produces:
  - `etiquetaCorta(texto): string`, `medidasNodo(nodo): { ancho, alto, radio }`, `MAX_ETIQUETA = 24`
  - `useSimulacion({ grafo }) → { posiciones: ShallowRef<Map<id,{x,y}>>, actualizar(visibles: Set, origen?: string), arrastrarInicio(id), arrastrar(id, x, y), arrastrarFin(id), setCompacto(bool) }`
  - `usePanZoom(svgRef, tamano: Ref<{ancho,alto}>) → { transform: ComputedRef<string>, recentrar(), aGrafo(evento) → {x,y} }`
  - `RedNodos` props `{ grafo, expandida, seleccion }`, emit `activar(id)`, expone `recentrar()` y `enfocar(id)`.
  - Cada nodo en el DOM lleva `data-nodo="<id>"`.

- [ ] **Step 1: Escribir la prueba `tests/medidas.test.js`**

```js
import { describe, it, expect } from 'vitest'
import { etiquetaCorta, medidasNodo, MAX_ETIQUETA } from '@/grafo/medidas'

describe('medidas', () => {
  it('acorta etiquetas largas con puntos suspensivos', () => {
    expect(etiquetaCorta('Proyectos')).toBe('Proyectos')
    const larga = 'Architecting with Google Compute Engine'
    const corta = etiquetaCorta(larga)
    expect(corta).toHaveLength(MAX_ETIQUETA)
    expect(corta.endsWith('…')).toBe(true)
  })

  it('el centro es un círculo fijo y las tecnologías reservan espacio para el logo', () => {
    expect(medidasNodo({ tipo: 'centro', etiqueta: 'Simón' })).toEqual({ ancho: 96, alto: 96, radio: 64 })
    const sinLogo = medidasNodo({ tipo: 'proyecto', etiqueta: 'Vue' })
    const conLogo = medidasNodo({ tipo: 'tecnologia', etiqueta: 'Vue' })
    expect(conLogo.ancho - sinLogo.ancho).toBe(20)
    expect(conLogo.radio).toBeGreaterThanOrEqual(conLogo.alto)
  })

  it('las secciones son más altas que los hijos', () => {
    expect(medidasNodo({ tipo: 'seccion', etiqueta: 'Proyectos' }).alto).toBe(40)
    expect(medidasNodo({ tipo: 'hito', etiqueta: 'Proyectos' }).alto).toBe(32)
  })
})
```

- [ ] **Step 2: Ejecutar y ver que falla**

Run: `npx vitest run tests/medidas.test.js` → FAIL (no existe `@/grafo/medidas`).

- [ ] **Step 3: Crear `src/grafo/medidas.js`**

```js
export const MAX_ETIQUETA = 24

export function etiquetaCorta(texto) {
  return texto.length > MAX_ETIQUETA ? `${texto.slice(0, MAX_ETIQUETA - 1)}…` : texto
}

// Tamaño aproximado del nodo (píldora) según su texto; el radio se usa para evitar choques.
export function medidasNodo(nodo) {
  if (nodo.tipo === 'centro') return { ancho: 96, alto: 96, radio: 64 }
  const esSeccion = nodo.tipo === 'seccion'
  const alto = esSeccion ? 40 : 32
  const porCaracter = esSeccion ? 8.6 : 7.4
  const extra = nodo.tipo === 'tecnologia' ? 52 : 32
  const ancho = Math.round(etiquetaCorta(nodo.etiqueta).length * porCaracter + extra)
  return { ancho, alto, radio: Math.max(alto, Math.round(ancho * 0.42)) }
}
```

Run: `npx vitest run tests/medidas.test.js` → PASS (3 tests).

- [ ] **Step 4: Crear `src/grafo/useSimulacion.js`**

```js
import { shallowRef, onBeforeUnmount } from 'vue'
import { forceSimulation, forceLink, forceManyBody, forceCollide, forceX, forceY } from 'd3-force'
import { prefersReducedMotion } from '@/composables/useReducedMotion'
import { medidasNodo } from './medidas'

const RADIO_SECCIONES = 210

export function useSimulacion({ grafo }) {
  const posiciones = shallowRef(new Map())
  const reducido = prefersReducedMotion()
  const simNodos = new Map()
  const inicio = performance.now()
  let nodosFlotar = []

  function flotar() {
    if (reducido) return
    const t = (performance.now() - inicio) / 1000
    for (const n of nodosFlotar) {
      if (n.fx != null) continue
      n.vx += Math.sin(t * n.vel + n.fase) * 0.03
      n.vy += Math.cos(t * n.vel * 0.9 + n.fase) * 0.03
    }
  }
  flotar.initialize = (ns) => {
    nodosFlotar = ns
  }

  const distancia = (l) => (l.tipo === 'usa' ? 170 : l.desdeCentro ? RADIO_SECCIONES : 125)
  const fuerza = (l) => (l.tipo === 'usa' ? 0.12 : 0.8)

  const sim = forceSimulation([])
    .velocityDecay(0.35)
    .force('enlace', forceLink([]).id((d) => d.id).distance(distancia).strength(fuerza))
    .force('carga', forceManyBody().strength((d) => (d.id === 'centro' ? -900 : -380)).distanceMax(650))
    .force('colision', forceCollide((d) => medidasNodo(grafo.porId.get(d.id)).radio + 6).iterations(2))
    .force('x', forceX(0).strength(0.04))
    .force('y', forceY(0).strength(0.05))
    .force('flotar', flotar)
    .on('tick', publicar)
    .stop()

  function publicar() {
    const m = new Map()
    for (const n of sim.nodes()) m.set(n.id, { x: n.x, y: n.y })
    posiciones.value = m
  }

  function posicionInicial(nodo, origen) {
    if (nodo.id === 'centro') return { x: 0, y: 0 }
    if (nodo.tipo === 'seccion') {
      if (!reducido) return { x: (Math.random() - 0.5) * 10, y: (Math.random() - 0.5) * 10 }
      const secciones = grafo.nodos.filter((n) => n.tipo === 'seccion')
      const ang = (secciones.indexOf(nodo) / secciones.length) * Math.PI * 2 - Math.PI / 2
      return { x: Math.cos(ang) * RADIO_SECCIONES, y: Math.sin(ang) * RADIO_SECCIONES }
    }
    const base = simNodos.get(nodo.padre) ?? simNodos.get(origen) ?? { x: 0, y: 0 }
    return { x: base.x + (Math.random() - 0.5) * 40, y: base.y + (Math.random() - 0.5) * 40 }
  }

  function actualizar(visibles, origen = null) {
    for (const id of visibles) {
      if (simNodos.has(id)) continue
      const nodo = grafo.porId.get(id)
      if (!nodo) continue
      const p = posicionInicial(nodo, origen)
      const simNodo = { id, x: p.x, y: p.y, fase: Math.random() * Math.PI * 2, vel: 0.4 + Math.random() * 0.5 }
      if (id === 'centro') Object.assign(simNodo, { fx: 0, fy: 0 })
      simNodos.set(id, simNodo)
    }
    for (const id of [...simNodos.keys()]) if (!visibles.has(id)) simNodos.delete(id)

    const enlaces = grafo.enlaces
      .filter((e) => simNodos.has(e.desde) && simNodos.has(e.hasta))
      .map((e) => ({ source: e.desde, target: e.hasta, tipo: e.tipo, desdeCentro: e.desde === 'centro' }))

    sim.nodes([...simNodos.values()])
    sim.force('enlace').links(enlaces)

    if (reducido) {
      sim.alpha(1)
      for (let i = 0; i < 300; i += 1) sim.tick()
      publicar()
    } else {
      sim.alpha(0.7).alphaTarget(0.02).restart()
    }
  }

  function arrastrarInicio(id) {
    const n = simNodos.get(id)
    if (!n || id === 'centro') return
    n.fx = n.x
    n.fy = n.y
    if (!reducido) sim.alphaTarget(0.25).restart()
  }

  function arrastrar(id, x, y) {
    const n = simNodos.get(id)
    if (!n || id === 'centro') return
    n.fx = x
    n.fy = y
    if (reducido) {
      n.x = x
      n.y = y
      publicar()
    }
  }

  function arrastrarFin(id) {
    const n = simNodos.get(id)
    if (!n || id === 'centro') return
    n.fx = null
    n.fy = null
    if (!reducido) sim.alphaTarget(0.02)
  }

  // En pantallas angostas la red se estira en vertical.
  function setCompacto(compacto) {
    sim.force('x').strength(compacto ? 0.14 : 0.04)
    sim.force('y').strength(compacto ? 0.02 : 0.05)
    if (!reducido) sim.alpha(0.5).restart()
  }

  onBeforeUnmount(() => sim.stop())

  return { posiciones, actualizar, arrastrarInicio, arrastrar, arrastrarFin, setCompacto }
}
```

- [ ] **Step 5: Crear `src/grafo/usePanZoom.js`**

```js
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const K_MIN = 0.35
const K_MAX = 2.5

export function usePanZoom(svgRef, tamano) {
  const k = ref(1)
  const tx = ref(0)
  const ty = ref(0)
  const punteros = new Map()
  let pan = null
  let pinch = null

  const transform = computed(() => `translate(${tx.value} ${ty.value}) scale(${k.value})`)
  const limitar = (v) => Math.min(K_MAX, Math.max(K_MIN, v))

  function recentrar() {
    const { ancho, alto } = tamano.value
    k.value = limitar(Math.min(ancho / 1100, alto / 820, 1.1))
    tx.value = ancho / 2
    ty.value = alto * (ancho < 700 ? 0.6 : 0.52)
  }

  function zoomEn(px, py, nuevaK) {
    const k2 = limitar(nuevaK)
    tx.value = px - ((px - tx.value) * k2) / k.value
    ty.value = py - ((py - ty.value) * k2) / k.value
    k.value = k2
  }

  function local(e) {
    const r = svgRef.value.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  function aGrafo(e) {
    const p = local(e)
    return { x: (p.x - tx.value) / k.value, y: (p.y - ty.value) / k.value }
  }

  function empezarPan(p) {
    pan = { x: p.x, y: p.y, tx: tx.value, ty: ty.value }
  }

  function onWheel(e) {
    e.preventDefault()
    const p = local(e)
    zoomEn(p.x, p.y, k.value * Math.exp(-e.deltaY * 0.0015))
  }

  function onDown(e) {
    if (e.target.closest('[data-nodo]')) return
    svgRef.value.setPointerCapture(e.pointerId)
    const p = local(e)
    punteros.set(e.pointerId, p)
    if (punteros.size === 1) empezarPan(p)
    if (punteros.size === 2) {
      const [a, b] = [...punteros.values()]
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, k: k.value }
      pan = null
    }
  }

  function onMove(e) {
    if (!punteros.has(e.pointerId)) return
    const p = local(e)
    punteros.set(e.pointerId, p)
    if (pinch && punteros.size === 2) {
      const [a, b] = [...punteros.values()]
      zoomEn((a.x + b.x) / 2, (a.y + b.y) / 2, (pinch.k * Math.hypot(a.x - b.x, a.y - b.y)) / pinch.d)
    } else if (pan) {
      tx.value = pan.tx + p.x - pan.x
      ty.value = pan.ty + p.y - pan.y
    }
  }

  function onUp(e) {
    punteros.delete(e.pointerId)
    if (punteros.size < 2) pinch = null
    if (punteros.size === 1) empezarPan([...punteros.values()][0])
    if (punteros.size === 0) pan = null
  }

  onMounted(() => {
    const s = svgRef.value
    s.addEventListener('wheel', onWheel, { passive: false })
    s.addEventListener('pointerdown', onDown)
    s.addEventListener('pointermove', onMove)
    s.addEventListener('pointerup', onUp)
    s.addEventListener('pointercancel', onUp)
  })

  onBeforeUnmount(() => {
    const s = svgRef.value
    if (!s) return
    s.removeEventListener('wheel', onWheel)
    s.removeEventListener('pointerdown', onDown)
    s.removeEventListener('pointermove', onMove)
    s.removeEventListener('pointerup', onUp)
    s.removeEventListener('pointercancel', onUp)
  })

  return { transform, recentrar, aGrafo }
}
```

- [ ] **Step 6: Crear `src/components/red/NodoRed.vue`**

```vue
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

.nodo:hover .nodo__forma,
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
```

- [ ] **Step 7: Crear `src/components/red/RedNodos.vue`**

```vue
<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import NodoRed from './NodoRed.vue'
import { useSimulacion } from '@/grafo/useSimulacion'
import { usePanZoom } from '@/grafo/usePanZoom'
import { idsVisibles, idsEnFoco, enlaceResaltado, tieneHijos } from '@/grafo/estado'
import { perfil } from '@/data/perfil'

const props = defineProps({
  grafo: { type: Object, required: true },
  expandida: { type: String, default: null },
  seleccion: { type: String, default: null },
})
const emit = defineEmits(['activar'])

const svg = ref(null)
const tamano = ref({ ancho: 1200, alto: 800 })
const { posiciones, actualizar, arrastrarInicio, arrastrar, arrastrarFin, setCompacto } = useSimulacion({
  grafo: props.grafo,
})
const { transform, recentrar, aGrafo } = usePanZoom(svg, tamano)

const estado = computed(() => ({ expandida: props.expandida, seleccion: props.seleccion }))
const visibles = computed(() => idsVisibles(props.grafo, estado.value))
const enFoco = computed(() => idsEnFoco(props.grafo, estado.value))

const nodosVisibles = computed(() =>
  props.grafo.nodos.filter((n) => visibles.value.has(n.id) && posiciones.value.has(n.id)),
)
const enlacesVisibles = computed(() =>
  props.grafo.enlaces.filter((e) => posiciones.value.has(e.desde) && posiciones.value.has(e.hasta)),
)

const pos = (id) => posiciones.value.get(id)
const atenuado = (id) => !!enFoco.value && !enFoco.value.has(id)
const enlaceAtenuado = (e) => !!enFoco.value && !(enFoco.value.has(e.desde) && enFoco.value.has(e.hasta))

watch(visibles, (v) => actualizar(v, props.seleccion))

// Arrastre de nodos: si el puntero casi no se movió, cuenta como clic.
let arrastre = null

function onNodoDown(e, id) {
  if (e.button !== 0) return
  e.currentTarget.setPointerCapture(e.pointerId)
  arrastre = { id, x: e.clientX, y: e.clientY, movido: false, pointerId: e.pointerId }
}

function onNodoMove(e) {
  if (!arrastre || e.pointerId !== arrastre.pointerId) return
  if (!arrastre.movido) {
    if (Math.hypot(e.clientX - arrastre.x, e.clientY - arrastre.y) < 5) return
    arrastre.movido = true
    arrastrarInicio(arrastre.id)
  }
  const p = aGrafo(e)
  arrastrar(arrastre.id, p.x, p.y)
}

function onNodoUp(e) {
  if (!arrastre || e.pointerId !== arrastre.pointerId) return
  if (arrastre.movido) arrastrarFin(arrastre.id)
  else emit('activar', arrastre.id)
  arrastre = null
}

function enfocar(id) {
  nextTick(() => svg.value?.querySelector(`[data-nodo="${CSS.escape(id)}"]`)?.focus())
}

let observador
onMounted(() => {
  const medir = () => {
    const r = svg.value.getBoundingClientRect()
    tamano.value = { ancho: r.width, alto: r.height }
    setCompacto(r.width < 700)
  }
  medir()
  recentrar()
  observador = new ResizeObserver(medir)
  observador.observe(svg.value)
  actualizar(visibles.value)
})

onBeforeUnmount(() => observador?.disconnect())

defineExpose({ recentrar, enfocar })
</script>

<template>
  <svg
    ref="svg"
    class="red"
    role="group"
    aria-label="Red de conocimientos de Simón. Usa Tab para recorrer los nodos y Enter para abrirlos."
  >
    <defs>
      <linearGradient id="grad-centro" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#8b5cf6" />
        <stop offset="1" stop-color="#22d3ee" />
      </linearGradient>
      <clipPath id="recorte-foto"><circle r="45" /></clipPath>
    </defs>

    <g :transform="transform">
      <g class="enlaces">
        <line
          v-for="e in enlacesVisibles"
          :key="e.id"
          :x1="pos(e.desde).x"
          :y1="pos(e.desde).y"
          :x2="pos(e.hasta).x"
          :y2="pos(e.hasta).y"
          :class="[
            'enlace',
            `enlace--${e.tipo}`,
            { 'enlace--resaltado': enlaceResaltado(e, seleccion), 'enlace--atenuado': enlaceAtenuado(e) },
          ]"
        />
      </g>
      <g class="nodos">
        <NodoRed
          v-for="n in nodosVisibles"
          :key="n.id"
          :nodo="n"
          :x="pos(n.id).x"
          :y="pos(n.id).y"
          :foto="perfil.foto"
          :atenuado="atenuado(n.id)"
          :seleccionado="seleccion === n.id"
          :expandido="expandida === n.id"
          :expandible="n.tipo === 'seccion' && tieneHijos(grafo, n.id)"
          @activar="emit('activar', n.id)"
          @pointerdown="onNodoDown($event, n.id)"
          @pointermove="onNodoMove"
          @pointerup="onNodoUp"
          @pointercancel="onNodoUp"
        />
      </g>
    </g>
  </svg>
</template>

<style scoped>
.red {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: grab;
}

.red:active {
  cursor: grabbing;
}

.enlace {
  stroke: rgba(167, 139, 250, 0.35);
  stroke-width: 1.2;
  transition: opacity 0.3s;
}

.enlace--usa {
  stroke: rgba(244, 114, 182, 0.35);
  stroke-dasharray: 4 5;
}

.enlace--resaltado {
  stroke: #f472b6;
  stroke-width: 2.2;
  stroke-dasharray: none;
  filter: drop-shadow(0 0 4px #f472b6);
}

.enlace--atenuado {
  opacity: 0.15;
}
</style>
```

- [ ] **Step 8: Conectar en `src/App.vue`** (reemplazar el archivo completo)

```vue
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import AuroraBackground from '@/components/ui/AuroraBackground.vue'
import RedNodos from '@/components/red/RedNodos.vue'
import { grafo } from '@/grafo/datos'
import { alActivar, alEscape } from '@/grafo/estado'

const estado = ref({ expandida: null, seleccion: null })
const red = ref(null)

function activar(id) {
  estado.value = alActivar(grafo, estado.value, id)
}

function teclaGlobal(e) {
  if (e.key === 'Escape') estado.value = alEscape(estado.value)
}

onMounted(() => window.addEventListener('keydown', teclaGlobal))
onBeforeUnmount(() => window.removeEventListener('keydown', teclaGlobal))
</script>

<template>
  <div class="fondo" aria-hidden="true"><AuroraBackground /></div>
  <main class="app app--red">
    <RedNodos
      ref="red"
      :grafo="grafo"
      :expandida="estado.expandida"
      :seleccion="estado.seleccion"
      @activar="activar"
    />
  </main>
</template>

<style scoped>
.fondo {
  position: fixed;
  inset: 0;
  z-index: 0;
}

.app {
  position: relative;
  z-index: 1;
}

.app--red {
  position: fixed;
  inset: 0;
  overflow: hidden;
}
</style>
```

- [ ] **Step 9: Verificar**

Run: `npm test` → 54 passed. Run: `npm run build` → sin advertencias.
Navegador (lo hace el controlador si el implementador no tiene navegador): la red aparece con Simón al centro y 6 secciones; clic en Proyectos despliega 6 nodos cian y atenúa el resto; clic en FinnFlow muestra TypeScript, Django, PostgreSQL y React unidos con líneas rosadas; arrastrar un nodo funciona; rueda hace zoom; arrastrar el fondo mueve la red; Tab recorre nodos y Enter los activa; Esc colapsa; sin errores de consola.

- [ ] **Step 10: Commit**

```bash
git add src/grafo src/components/red src/App.vue tests/medidas.test.js
git commit -m "feat: red de nodos con física, arrastre, pan/zoom y teclado

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 5: Barra superior e introducción

**Files:**
- Create: `src/components/red/BarraSuperior.vue`, `src/components/red/IntroCentro.vue`
- Modify: `src/App.vue`

**Interfaces:**
- Consumes: `RedNodos` expone `recentrar()`; `useTypewriter`, `splitHighlight` (`src/composables/useTypewriter.js`); `AppButton`, `IconSvg`; `perfil`.
- Produces: `BarraSuperior` emite `inicio` y `recentrar`; slot por defecto para botones extra (la Task 8 lo usa para "Vista lista").

- [ ] **Step 1: Crear `src/components/red/BarraSuperior.vue`**

```vue
<script setup>
import { mdiCrosshairsGps } from '@mdi/js'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'

defineProps({ mostrarRecentrar: { type: Boolean, default: true } })
const emit = defineEmits(['inicio', 'recentrar'])
</script>

<template>
  <header class="barra">
    <button class="barra__logo" type="button" aria-label="Volver al inicio de la red" @click="emit('inicio')">
      SB<span>.</span>
    </button>
    <div class="barra__acciones">
      <AppButton v-if="mostrarRecentrar" variant="secondary" class="barra__btn" @click="emit('recentrar')">
        <IconSvg :path="mdiCrosshairsGps" :size="18" /> <span class="barra__txt">Recentrar</span>
      </AppButton>
      <slot />
    </div>
  </header>
</template>

<style scoped>
.barra {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  height: var(--bar-h);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.25rem;
  background: linear-gradient(rgba(5, 3, 15, 0.85), rgba(5, 3, 15, 0));
}

.barra__logo {
  background: none;
  border: 0;
  cursor: pointer;
  font: 700 1.5rem var(--font-title);
  color: var(--text);
}

.barra__logo span {
  color: var(--cyan);
}

.barra__acciones {
  display: flex;
  gap: 0.6rem;
}

.barra__acciones :deep(.btn) {
  padding: 0.55rem 1rem;
  font-size: 0.88rem;
  background: rgba(12, 9, 32, 0.6);
  backdrop-filter: blur(8px);
}

@media (max-width: 520px) {
  .barra__txt {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
  }
}
</style>
```

- [ ] **Step 2: Crear `src/components/red/IntroCentro.vue`**

```vue
<script setup>
import { perfil } from '@/data/perfil'
import { useTypewriter, splitHighlight } from '@/composables/useTypewriter'

const { lineas, terminado } = useTypewriter(perfil.frase, { speed: 45, startDelay: 400 })
</script>

<template>
  <div class="intro">
    <p class="intro__hola">{{ perfil.saludo }}</p>
    <h1 class="intro__titulo">
      <span class="sr-only">{{ perfil.frase.join(' ') }}</span>
      <span class="intro__fantasma" aria-hidden="true">
        <template v-for="(linea, i) in perfil.frase" :key="i">
          {{ linea }}<br v-if="i < perfil.frase.length - 1" />
        </template>
      </span>
      <span class="intro__tipeado" aria-hidden="true">
        <template v-for="(linea, i) in lineas" :key="i">
          <template v-for="(parte, j) in splitHighlight(linea, perfil.nombreDestacado, perfil.frase[i])" :key="j">
            <span v-if="parte.destacado" class="shimmer">{{ parte.texto }}</span>
            <template v-else>{{ parte.texto }}</template>
          </template>
          <br v-if="i < lineas.length - 1" />
        </template>
        <span :class="['intro__cursor', { 'intro__cursor--parpadeo': terminado }]"></span>
      </span>
    </h1>
    <p class="intro__rol">{{ perfil.rol }}</p>
    <p class="intro__ayuda">Explora la red: haz clic en un nodo, arrástralo o usa Tab y Enter.</p>
  </div>
</template>

<style scoped>
.intro {
  position: fixed;
  z-index: 2;
  top: calc(var(--bar-h) + 0.5rem);
  left: 1.5rem;
  max-width: 400px;
  pointer-events: none;
}

.intro__hola {
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--cyan);
}

.intro__titulo {
  position: relative;
  margin: 0.35rem 0 0.5rem;
  font-size: clamp(1.6rem, 3vw, 2.4rem);
}

.intro__fantasma {
  visibility: hidden;
}

.intro__tipeado {
  position: absolute;
  inset: 0;
}

.intro__cursor {
  display: inline-block;
  width: 3px;
  height: 0.9em;
  margin-left: 4px;
  vertical-align: -0.08em;
  background: var(--cyan);
}

.intro__cursor--parpadeo {
  animation: parpadeo 1s steps(1) infinite;
}

.intro__rol {
  color: var(--text-muted);
  font-size: 0.95rem;
}

.intro__ayuda {
  margin-top: 0.6rem;
  font-size: 0.8rem;
  color: rgba(165, 176, 214, 0.75);
}

@keyframes parpadeo {
  50% {
    opacity: 0;
  }
}

@media (max-width: 700px) {
  .intro {
    left: 1rem;
    right: 1rem;
    max-width: none;
  }

  .intro__titulo {
    font-size: 1.45rem;
  }

  .intro__ayuda {
    display: none;
  }
}
</style>
```

- [ ] **Step 3: Actualizar `src/App.vue`**

En `<script setup>`, agregar los imports y la función `irAlInicio`:

```js
import BarraSuperior from '@/components/red/BarraSuperior.vue'
import IntroCentro from '@/components/red/IntroCentro.vue'
```

```js
function irAlInicio() {
  estado.value = { expandida: null, seleccion: null }
  red.value?.recentrar()
}
```

Reemplazar el `<template>` por:

```vue
<template>
  <div class="fondo" aria-hidden="true"><AuroraBackground /></div>
  <BarraSuperior @inicio="irAlInicio" @recentrar="red?.recentrar()" />
  <main class="app app--red">
    <IntroCentro />
    <RedNodos
      ref="red"
      :grafo="grafo"
      :expandida="estado.expandida"
      :seleccion="estado.seleccion"
      @activar="activar"
    />
  </main>
</template>
```

- [ ] **Step 4: Verificar**

Run: `npm test` → 54 passed. Run: `npm run build` → sin advertencias.
Navegador: arriba a la izquierda "¡Hola a todos!", la frase se escribe con "Simón" brillando, debajo el rol y la ayuda; "SB." vuelve al estado inicial; "Recentrar" centra la red tras moverla; en 375 px el texto no tapa al nodo central (la red queda más abajo) y el botón muestra solo el ícono.

- [ ] **Step 5: Commit**

```bash
git add src/components/red/BarraSuperior.vue src/components/red/IntroCentro.vue src/App.vue
git commit -m "feat: barra superior e introducción con frase tipeada

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 6: Panel de detalle (perfil, proyecto, hito, tecnología, interés)

**Files:**
- Create: `src/styles/paneles.css`, `src/components/red/PanelDetalle.vue`, `src/components/red/paneles/PiePortafolio.vue`, `src/components/red/paneles/PanelPerfil.vue`, `src/components/red/paneles/PanelProyecto.vue`, `src/components/red/paneles/PanelHito.vue`, `src/components/red/paneles/PanelTecnologia.vue`, `src/components/red/paneles/PanelInteres.vue`
- Modify: `src/main.js`, `src/App.vue`

**Interfaces:**
- Consumes: `grafo`, `normalizarTecnologia`, `RedNodos.enfocar(id)`, `alEscape`, `AppButton`, `IconSvg`, `src/data/*`.
- Produces:
  - Props comunes de los paneles de contenido: `nodo` (Object, requerido), `grafo` (Object, requerido), `nivel` (Number, default 2 — nivel del título), `tituloId` (String, default `'panel-titulo'`), `interactivo` (Boolean, default `true` — si es `false` no hay botones que naveguen por el grafo). Emiten `activar(id)`.
  - `PanelPerfil` además acepta `conPie` (Boolean, default `true`).
  - `PiePortafolio` sin props.
  - `PanelDetalle` props `{ nodo, grafo }`, emite `cerrar` y `activar(id)`.

- [ ] **Step 1: Crear `src/styles/paneles.css` e importarlo en `src/main.js`**

```css
/* Estilos compartidos del contenido de los paneles y de la vista lista */
.pn {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.pn-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 12px;
  border: 1px solid var(--glass-border);
}

.pn-cabecera {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.pn-meta {
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--cyan);
}

.pn-titulo {
  font-size: 1.35rem;
}

.pn-sub {
  color: var(--text-muted);
  font-size: 0.9rem;
}

.pn-texto {
  color: #cdd5f3;
  font-size: 0.95rem;
}

.pn-logo {
  width: 52px;
  height: 52px;
  padding: 6px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.92);
  object-fit: contain;
  flex: none;
}

.pn-subtitulo {
  font-size: 0.95rem;
  color: var(--text);
}

.pn-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.pn-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.75rem 0.3rem 0.35rem;
  border-radius: 999px;
  border: 1px solid var(--c-tecnologia);
  background: rgba(244, 114, 182, 0.1);
  font-size: 0.85rem;
  color: var(--text);
}

button.pn-chip {
  cursor: pointer;
}

button.pn-chip:hover {
  background: rgba(244, 114, 182, 0.22);
}

.pn-chip img {
  width: 22px;
  height: 22px;
  padding: 3px;
  border-radius: 50%;
  background: #fff;
  object-fit: contain;
}

.pn-aviso {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px dashed var(--glass-border);
  font-size: 0.85rem;
  color: var(--text-muted);
}

.pn-acciones {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.pn-lista {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.pn-enlace-nodo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0.6rem 0.8rem;
  border-radius: 10px;
  border: 1px solid rgba(34, 211, 238, 0.4);
  background: rgba(34, 211, 238, 0.08);
  cursor: pointer;
  text-align: left;
}

.pn-enlace-nodo:hover {
  background: rgba(34, 211, 238, 0.18);
}

.pn-icono {
  width: 56px;
  height: 56px;
  display: grid;
  place-items: center;
  border-radius: 16px;
  background: linear-gradient(135deg, #059669, #0e7490);
  color: #fff;
}

.pn-redes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.pn-redes a {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  border: 1px solid var(--glass-border);
  color: var(--text);
  font-size: 0.88rem;
}

.pn-redes a:hover {
  border-color: var(--cyan);
}
```

En `src/main.js`, después de `import './styles/base.css'`, agregar:

```js
import './styles/paneles.css'
```

- [ ] **Step 2: Crear `src/components/red/paneles/PiePortafolio.vue`**

```vue
<script setup>
import { footer } from '@/data/footer'
</script>

<template>
  <div class="pie">
    <h3 class="pn-subtitulo">Situación actual</h3>
    <p class="pn-texto">{{ footer.situacionActual }}</p>
    <p class="pie__tec">
      Tecnologías usadas:
      <span v-for="t in footer.tecnologiasUsadas" :key="t" class="pie__tag">{{ t }}</span>
    </p>
    <p class="pie__copy">{{ footer.copyright }} {{ footer.autor }}</p>
  </div>
</template>

<style scoped>
.pie {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding-top: 1rem;
  border-top: 1px solid var(--glass-border);
}

.pie__tec {
  font-size: 0.85rem;
  color: var(--text-muted);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
}

.pie__tag {
  padding: 0.1rem 0.6rem;
  border-radius: 999px;
  border: 1px solid rgba(34, 211, 238, 0.4);
  color: var(--cyan);
  font-size: 0.8rem;
}

.pie__copy {
  font-size: 0.78rem;
  color: var(--text-muted);
}
</style>
```

- [ ] **Step 3: Crear `src/components/red/paneles/PanelPerfil.vue`**

```vue
<script setup>
import { mdiEmail } from '@mdi/js'
import IconSvg from '@/components/ui/IconSvg.vue'
import PiePortafolio from './PiePortafolio.vue'
import { perfil, redes } from '@/data/perfil'

defineProps({
  nodo: { type: Object, required: true },
  grafo: { type: Object, required: true },
  nivel: { type: Number, default: 2 },
  tituloId: { type: String, default: 'panel-titulo' },
  interactivo: { type: Boolean, default: true },
  conPie: { type: Boolean, default: true },
})
defineEmits(['activar'])
</script>

<template>
  <div class="pn">
    <div class="perfil">
      <img class="perfil__foto" :src="perfil.foto" :alt="`Foto de ${perfil.nombreCompleto}`" />
      <div>
        <component :is="`h${nivel}`" :id="tituloId" class="pn-titulo">{{ perfil.nombreCompleto }}</component>
        <p class="pn-sub">{{ perfil.rol }}</p>
      </div>
    </div>
    <p class="pn-texto">{{ perfil.presentacion }}</p>
    <a class="perfil__correo" :href="`mailto:${perfil.correo}`">
      <IconSvg :path="mdiEmail" :size="18" /> {{ perfil.correo }}
    </a>
    <ul class="pn-redes">
      <li v-for="red in redes" :key="red.nombre">
        <a :href="red.url" target="_blank" rel="noopener noreferrer">
          <IconSvg :path="red.icono" :size="18" /> {{ red.nombre }}
        </a>
      </li>
    </ul>
    <PiePortafolio v-if="conPie" />
  </div>
</template>

<style scoped>
.perfil {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.perfil__foto {
  width: 84px;
  height: 84px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid transparent;
  background: linear-gradient(#0c0920, #0c0920) padding-box, linear-gradient(135deg, #8b5cf6, #22d3ee) border-box;
}

.perfil__correo {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.92rem;
}
</style>
```

- [ ] **Step 4: Crear `src/components/red/paneles/PanelProyecto.vue`**

```vue
<script setup>
import { computed } from 'vue'
import { mdiGithub, mdiOpenInNew, mdiLock } from '@mdi/js'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import { avisoConfidencial } from '@/data/proyectos'
import { normalizarTecnologia } from '@/grafo/construirGrafo'

const props = defineProps({
  nodo: { type: Object, required: true },
  grafo: { type: Object, required: true },
  nivel: { type: Number, default: 2 },
  tituloId: { type: String, default: 'panel-titulo' },
  interactivo: { type: Boolean, default: true },
})
const emit = defineEmits(['activar'])

const p = computed(() => props.nodo.datos)
const idTecnologia = (t) => `tecnologia:${normalizarTecnologia(t.nombre)}`
</script>

<template>
  <article class="pn">
    <img class="pn-img" :src="p.imagen" :alt="`Captura de ${p.titulo}`" loading="lazy" />
    <component :is="`h${nivel}`" :id="tituloId" class="pn-titulo">{{ p.titulo }}</component>
    <p class="pn-texto">{{ p.descripcion }}</p>

    <h3 class="pn-subtitulo">Tecnologías</h3>
    <ul class="pn-chips">
      <li v-for="t in p.tecnologias" :key="t.nombre">
        <button v-if="interactivo" type="button" class="pn-chip" @click="emit('activar', idTecnologia(t))">
          <img :src="t.logo" alt="" /> {{ t.nombre }}
        </button>
        <span v-else class="pn-chip"><img :src="t.logo" alt="" /> {{ t.nombre }}</span>
      </li>
    </ul>

    <p v-if="p.accion.tipo === 'confidencial'" class="pn-aviso">
      <IconSvg :path="mdiLock" :size="16" /> {{ avisoConfidencial }}
    </p>
    <div v-else class="pn-acciones">
      <AppButton
        v-if="p.accion.tipo === 'repositorio'"
        :href="p.accion.url"
        variant="secondary"
        external
        :aria-label="`Repositorio de ${p.titulo}`"
      >
        <IconSvg :path="mdiGithub" :size="18" /> Repositorio
      </AppButton>
      <AppButton v-else :href="p.accion.url" external :aria-label="`Visitar sitio de ${p.titulo}`">
        Visitar sitio <IconSvg :path="mdiOpenInNew" :size="16" />
      </AppButton>
    </div>
  </article>
</template>
```

- [ ] **Step 5: Crear `src/components/red/paneles/PanelHito.vue`**

```vue
<script setup>
import { computed } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'

const props = defineProps({
  nodo: { type: Object, required: true },
  grafo: { type: Object, required: true },
  nivel: { type: Number, default: 2 },
  tituloId: { type: String, default: 'panel-titulo' },
  interactivo: { type: Boolean, default: true },
})
defineEmits(['activar'])

const h = computed(() => props.nodo.datos)
</script>

<template>
  <article class="pn">
    <img class="pn-img" :src="h.imagen" alt="" loading="lazy" />
    <div class="pn-cabecera">
      <div>
        <p class="pn-meta">{{ h.fecha }}</p>
        <component :is="`h${nivel}`" :id="tituloId" class="pn-titulo">{{ h.titulo }}</component>
        <p class="pn-sub">{{ h.sub }}</p>
      </div>
      <img v-if="h.logo" class="pn-logo" :src="h.logo" :alt="`Logo ${h.logoAlt}`" />
    </div>
    <p class="pn-texto">{{ h.descripcion }}</p>
    <div v-if="h.enlace" class="pn-acciones">
      <AppButton :href="h.enlace.url" variant="secondary" external>
        <IconSvg :path="h.enlace.icono" :size="18" /> {{ h.enlace.texto }}
      </AppButton>
    </div>
  </article>
</template>
```

- [ ] **Step 6: Crear `src/components/red/paneles/PanelTecnologia.vue`**

```vue
<script setup>
import { computed } from 'vue'
import { mdiChevronRight } from '@mdi/js'
import IconSvg from '@/components/ui/IconSvg.vue'

const props = defineProps({
  nodo: { type: Object, required: true },
  grafo: { type: Object, required: true },
  nivel: { type: Number, default: 2 },
  tituloId: { type: String, default: 'panel-titulo' },
  interactivo: { type: Boolean, default: true },
})
const emit = defineEmits(['activar'])

const usadaEn = computed(() =>
  props.grafo.enlaces
    .filter((e) => e.tipo === 'usa' && e.hasta === props.nodo.id)
    .map((e) => props.grafo.porId.get(e.desde)),
)
</script>

<template>
  <article class="pn">
    <div class="pn-cabecera">
      <component :is="`h${nivel}`" :id="tituloId" class="pn-titulo">{{ nodo.etiqueta }}</component>
      <img v-if="nodo.datos.logo" class="pn-logo" :src="nodo.datos.logo" alt="" />
    </div>
    <p v-if="nodo.datos.enConocimientos" class="pn-sub">Forma parte de mis conocimientos.</p>
    <template v-if="usadaEn.length">
      <h3 class="pn-subtitulo">Usada en</h3>
      <ul class="pn-lista">
        <li v-for="p in usadaEn" :key="p.id">
          <button v-if="interactivo" type="button" class="pn-enlace-nodo" @click="emit('activar', p.id)">
            {{ p.etiqueta }} <IconSvg :path="mdiChevronRight" :size="18" />
          </button>
          <span v-else class="pn-texto">{{ p.etiqueta }}</span>
        </li>
      </ul>
    </template>
  </article>
</template>
```

- [ ] **Step 7: Crear `src/components/red/paneles/PanelInteres.vue`**

```vue
<script setup>
import IconSvg from '@/components/ui/IconSvg.vue'

defineProps({
  nodo: { type: Object, required: true },
  grafo: { type: Object, required: true },
  nivel: { type: Number, default: 2 },
  tituloId: { type: String, default: 'panel-titulo' },
  interactivo: { type: Boolean, default: true },
})
defineEmits(['activar'])
</script>

<template>
  <article class="pn">
    <div class="pn-icono"><IconSvg :path="nodo.datos.icono" :size="30" /></div>
    <component :is="`h${nivel}`" :id="tituloId" class="pn-titulo">{{ nodo.datos.titulo }}</component>
    <p class="pn-texto">{{ nodo.datos.descripcion }}</p>
  </article>
</template>
```

- [ ] **Step 8: Crear `src/components/red/PanelDetalle.vue`**

```vue
<script setup>
import { computed, ref, watch, onMounted, nextTick } from 'vue'
import { mdiClose } from '@mdi/js'
import IconSvg from '@/components/ui/IconSvg.vue'
import PanelPerfil from './paneles/PanelPerfil.vue'
import PanelProyecto from './paneles/PanelProyecto.vue'
import PanelHito from './paneles/PanelHito.vue'
import PanelTecnologia from './paneles/PanelTecnologia.vue'
import PanelInteres from './paneles/PanelInteres.vue'

const props = defineProps({
  nodo: { type: Object, required: true },
  grafo: { type: Object, required: true },
})
const emit = defineEmits(['cerrar', 'activar'])

const POR_TIPO = {
  proyecto: PanelProyecto,
  hito: PanelHito,
  tecnologia: PanelTecnologia,
  interes: PanelInteres,
}

const componente = computed(() => {
  const { tipo, id } = props.nodo
  if (tipo === 'centro' || id === 'seccion:sobre-mi') return PanelPerfil
  return POR_TIPO[tipo] ?? null
})

const panel = ref(null)
const contenido = ref(null)

function enfocar() {
  nextTick(() => {
    contenido.value?.scrollTo?.(0, 0)
    panel.value?.focus()
  })
}

onMounted(enfocar)
watch(() => props.nodo.id, enfocar)
</script>

<template>
  <aside ref="panel" class="panel" role="dialog" aria-labelledby="panel-titulo" tabindex="-1">
    <button class="panel__cerrar" type="button" aria-label="Cerrar panel" @click="emit('cerrar')">
      <IconSvg :path="mdiClose" :size="20" />
    </button>
    <div ref="contenido" class="panel__contenido">
      <component :is="componente" v-if="componente" :nodo="nodo" :grafo="grafo" @activar="(id) => emit('activar', id)" />
    </div>
  </aside>
</template>

<style scoped>
.panel {
  position: fixed;
  z-index: 20;
  top: calc(var(--bar-h) + 10px);
  right: 12px;
  bottom: 12px;
  width: min(420px, calc(100% - 24px));
  display: flex;
  flex-direction: column;
  border-radius: 18px;
  background: rgba(14, 10, 38, 0.86);
  border: 1px solid rgba(167, 139, 250, 0.35);
  backdrop-filter: blur(16px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  animation: entrar 0.35s ease;
}

.panel:focus {
  outline: none;
}

.panel:focus-visible {
  outline: 2px solid var(--cyan);
}

.panel__cerrar {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 1;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid var(--glass-border);
  background: rgba(5, 3, 15, 0.7);
  cursor: pointer;
}

.panel__cerrar:hover {
  border-color: var(--cyan);
}

.panel__contenido {
  overflow-y: auto;
  padding: 1.5rem 1.4rem 1.6rem;
}

@keyframes entrar {
  from {
    opacity: 0;
    transform: translateX(24px);
  }
}

@media (max-width: 899px) {
  .panel {
    top: auto;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: 75vh;
    border-radius: 20px 20px 0 0;
    animation-name: subir;
  }

  @keyframes subir {
    from {
      transform: translateY(40px);
      opacity: 0;
    }
  }
}
</style>
```

- [ ] **Step 9: Conectar el panel en `src/App.vue`**

En `<script setup>`, agregar `computed` al import de vue y el import del panel:

```js
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import PanelDetalle from '@/components/red/PanelDetalle.vue'
```

Agregar debajo de `const red = ref(null)`:

```js
const nodoSeleccionado = computed(() => (estado.value.seleccion ? grafo.porId.get(estado.value.seleccion) : null))

function cerrarPanel() {
  const id = estado.value.seleccion
  estado.value = alEscape(estado.value)
  if (id) red.value?.enfocar(id)
}
```

Reemplazar `teclaGlobal` por:

```js
function teclaGlobal(e) {
  if (e.key !== 'Escape') return
  if (estado.value.seleccion) cerrarPanel()
  else estado.value = alEscape(estado.value)
}
```

Dentro de `<main>`, después de `<RedNodos ... />`, agregar:

```vue
    <PanelDetalle
      v-if="nodoSeleccionado"
      :nodo="nodoSeleccionado"
      :grafo="grafo"
      @cerrar="cerrarPanel"
      @activar="activar"
    />
```

- [ ] **Step 10: Verificar**

Run: `npm test` → 54 passed. Run: `npm run build` → sin advertencias.
Navegador: clic en Simón y en "Sobre mí" abre el perfil (foto, presentación, correo, redes, situación actual, créditos); un proyecto muestra imagen, descripción, chips y su acción (FinnFlow con aviso de confidencialidad, Rick and Morty con "Visitar sitio"); clic en un chip abre la tecnología y su lista "Usada en"; un hito muestra fecha, logo y su botón (Analítica CX → LinkedIn, FinnFlow → video); un interés muestra ícono y texto; ✕ y Esc cierran y el foco vuelve al nodo; en 375 px el panel sale desde abajo con 75vh.

- [ ] **Step 11: Commit**

```bash
git add src/styles/paneles.css src/main.js src/components/red src/App.vue
git commit -m "feat: panel de detalle para perfil, proyectos, hitos, tecnologías e intereses

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 7: Panel de contacto

**Files:**
- Create: `src/components/red/paneles/PanelContacto.vue`
- Modify: `src/components/red/PanelDetalle.vue`

**Interfaces:**
- Consumes: `validarContacto` (`src/utils/validarContacto.js`), `armarEnlaceWhatsapp` (`src/utils/whatsapp.js`), `contacto` (`src/data/contacto.js`), `@emailjs/browser`.
- Produces: `PanelContacto` con las props comunes de panel más `conTitulo` (Boolean, default `true`).

- [ ] **Step 1: Crear `src/components/red/paneles/PanelContacto.vue`**

```vue
<script setup>
import { reactive, ref, computed, nextTick } from 'vue'
import emailjs from '@emailjs/browser'
import { mdiSend, mdiWhatsapp, mdiMapMarker, mdiCheckCircle, mdiAlertCircle } from '@mdi/js'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import { contacto } from '@/data/contacto'
import { validarContacto } from '@/utils/validarContacto'
import { armarEnlaceWhatsapp } from '@/utils/whatsapp'

const props = defineProps({
  nodo: { type: Object, required: true },
  grafo: { type: Object, required: true },
  nivel: { type: Number, default: 2 },
  tituloId: { type: String, default: 'panel-titulo' },
  interactivo: { type: Boolean, default: true },
  conTitulo: { type: Boolean, default: true },
})
defineEmits(['activar'])

const campos = reactive({ from_email: '', from_name: '', subject: '', message: '' })
const errores = ref({})
const estado = ref('idle') // idle | enviando | ok | error
const ordenCampos = ['from_email', 'from_name', 'subject', 'message']
const lista = [
  { id: 'from_email', tipo: 'email', autocomplete: 'email' },
  { id: 'from_name', tipo: 'text', autocomplete: 'name' },
  { id: 'subject', tipo: 'text', autocomplete: 'off' },
]
const idCampo = (id) => `${props.tituloId}-${id}`

const enlaceWhatsapp = computed(() => armarEnlaceWhatsapp(contacto.whatsapp, campos))
const estadoTexto = computed(() => {
  if (estado.value === 'ok') return contacto.mensajes.ok
  if (estado.value === 'error') return contacto.mensajes.error
  return ''
})

async function enviar() {
  if (estado.value === 'enviando') return
  estado.value = 'idle'
  errores.value = validarContacto(campos)
  const primero = ordenCampos.find((id) => errores.value[id])
  if (primero) {
    await nextTick()
    document.getElementById(idCampo(primero))?.focus()
    return
  }
  estado.value = 'enviando'
  try {
    await emailjs.send(
      contacto.emailjs.serviceId,
      contacto.emailjs.templateId,
      { ...campos },
      { publicKey: contacto.emailjs.publicKey },
    )
    estado.value = 'ok'
    Object.assign(campos, { from_email: '', from_name: '', subject: '', message: '' })
  } catch (err) {
    console.error('EmailJS:', err)
    estado.value = 'error'
  }
}
</script>

<template>
  <div class="pn">
    <component :is="`h${nivel}`" v-if="conTitulo" :id="tituloId" class="pn-titulo">Contacto</component>

    <form class="form" novalidate @submit.prevent="enviar">
      <div v-for="c in lista" :key="c.id" class="campo">
        <label :for="idCampo(c.id)">{{ contacto.etiquetas[c.id] }}</label>
        <input
          :id="idCampo(c.id)"
          v-model="campos[c.id]"
          :type="c.tipo"
          :autocomplete="c.autocomplete"
          :aria-invalid="!!errores[c.id]"
          :aria-describedby="errores[c.id] ? `${idCampo(c.id)}-error` : undefined"
        />
        <span v-if="errores[c.id]" :id="`${idCampo(c.id)}-error`" class="campo__error">{{ errores[c.id] }}</span>
      </div>

      <div class="campo">
        <label :for="idCampo('message')">{{ contacto.etiquetas.message }}</label>
        <textarea
          :id="idCampo('message')"
          v-model="campos.message"
          rows="4"
          :aria-invalid="!!errores.message"
          :aria-describedby="errores.message ? `${idCampo('message')}-error` : undefined"
        ></textarea>
        <span v-if="errores.message" :id="`${idCampo('message')}-error`" class="campo__error">{{ errores.message }}</span>
      </div>

      <p
        :class="['form__estado', estado === 'ok' && 'form__estado--ok', estado === 'error' && 'form__estado--error']"
        role="status"
        aria-live="polite"
      >
        <template v-if="estadoTexto">
          <IconSvg :path="estado === 'ok' ? mdiCheckCircle : mdiAlertCircle" :size="18" /> {{ estadoTexto }}
        </template>
      </p>

      <div class="form__pie">
        <AppButton
          :href="enlaceWhatsapp"
          variant="secondary"
          external
          class="btn-whatsapp"
          aria-label="Escríbeme por WhatsApp (se abre en una pestaña nueva)"
        >
          <IconSvg :path="mdiWhatsapp" :size="18" /> WhatsApp
        </AppButton>
        <AppButton type="submit" :disabled="estado === 'enviando'">
          {{ estado === 'enviando' ? 'Enviando…' : 'Enviar' }}
          <IconSvg v-if="estado !== 'enviando'" :path="mdiSend" :size="18" />
        </AppButton>
      </div>
    </form>

    <div class="mapa">
      <iframe
        :src="contacto.mapaUrl"
        :title="`Mapa de ${contacto.ubicacion}`"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        allowfullscreen
      ></iframe>
      <p class="mapa__pie"><IconSvg :path="mdiMapMarker" :size="18" /> {{ contacto.ubicacion }}</p>
    </div>
  </div>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.campo label {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-muted);
}

.campo input,
.campo textarea {
  width: 100%;
  padding: 0.7rem 0.9rem;
  border-radius: 12px;
  border: 1px solid var(--glass-border);
  background: rgba(5, 3, 15, 0.6);
  resize: vertical;
}

.campo input:focus,
.campo textarea:focus {
  outline: none;
  border-color: var(--cyan);
  box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.2);
}

.campo [aria-invalid='true'] {
  border-color: #f87171;
}

.campo__error {
  font-size: 0.8rem;
  color: #fca5a5;
}

.form__estado {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.88rem;
  min-height: 1.2em;
}

.form__estado--ok {
  color: #6ee7b7;
}

.form__estado--error {
  color: #fca5a5;
}

.form__pie {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.6rem;
}

:deep(.btn-whatsapp:hover) {
  border-color: #25d366;
  color: #25d366;
}

.mapa {
  overflow: hidden;
  border-radius: 12px;
  border: 1px solid var(--glass-border);
}

.mapa iframe {
  display: block;
  width: 100%;
  height: 200px;
  border: 0;
  filter: invert(0.92) hue-rotate(180deg) brightness(0.95) contrast(0.9);
}

.mapa__pie {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.6rem 0.9rem;
  font-size: 0.85rem;
  color: var(--text-muted);
}
</style>
```

- [ ] **Step 2: Conectar en `src/components/red/PanelDetalle.vue`**

Agregar el import junto a los demás paneles:

```js
import PanelContacto from './paneles/PanelContacto.vue'
```

y en `componente`, después de la línea de `PanelPerfil`, agregar:

```js
  if (id === 'seccion:contacto') return PanelContacto
```

- [ ] **Step 3: Verificar**

Run: `npm test` → 54 passed. Run: `npm run build` → sin advertencias.
Navegador: clic en "Contacto" abre el formulario; "Enviar" con campos vacíos muestra 4 errores, enfoca el primero y no hace ninguna petición a `api.emailjs.com`; el botón WhatsApp tiene `href` `https://wa.me/56964621648?text=…`; el mapa se ve oscuro. **No completar un envío válido.**

- [ ] **Step 4: Commit**

```bash
git add src/components/red/paneles/PanelContacto.vue src/components/red/PanelDetalle.vue
git commit -m "feat: panel de contacto con correo, WhatsApp y mapa

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 8: Vista lista

**Files:**
- Create: `src/components/red/VistaLista.vue`
- Modify: `src/App.vue`

**Interfaces:**
- Consumes: `grafo`, paneles de la Task 6–7 (con `nivel`, `tituloId`, `interactivo`, `conPie`, `conTitulo`), `PiePortafolio`, `navegacion`, `perfil`, `proyectosIntro`, `BarraSuperior` (slot y prop `mostrarRecentrar`).
- Produces: `VistaLista` props `{ grafo }`. Estado de vista en la URL: `#lista` = vista lista; sin hash = red.

- [ ] **Step 1: Crear `src/components/red/VistaLista.vue`**

```vue
<script setup>
import { computed } from 'vue'
import PanelPerfil from './paneles/PanelPerfil.vue'
import PanelProyecto from './paneles/PanelProyecto.vue'
import PanelHito from './paneles/PanelHito.vue'
import PanelInteres from './paneles/PanelInteres.vue'
import PanelContacto from './paneles/PanelContacto.vue'
import PiePortafolio from './paneles/PiePortafolio.vue'
import { navegacion } from '@/data/navegacion'
import { perfil } from '@/data/perfil'
import { proyectosIntro } from '@/data/proyectos'

const props = defineProps({ grafo: { type: Object, required: true } })

const titulo = (id) => navegacion.find((n) => n.id === id).titulo
const porTipo = (tipo) => props.grafo.nodos.filter((n) => n.tipo === tipo)
const idLista = (nodo) => `lista-${nodo.id.replace(':', '-')}`

const tecnologias = computed(() => porTipo('tecnologia').filter((n) => n.datos.enConocimientos))
const hitos = computed(() => porTipo('hito'))
const proyectos = computed(() => porTipo('proyecto'))
const intereses = computed(() => porTipo('interes'))
const centro = computed(() => props.grafo.porId.get('centro'))
const nodoContacto = computed(() => props.grafo.porId.get('seccion:contacto'))
</script>

<template>
  <div class="lista container">
    <header class="lista__cabecera">
      <p class="lista__hola">{{ perfil.saludo }}</p>
      <h1 class="lista__titulo">{{ perfil.frase.join(' ') }}</h1>
      <p class="pn-sub">{{ perfil.rol }}</p>
    </header>

    <section class="lista__seccion" aria-labelledby="lista-h-sobre-mi">
      <h2 id="lista-h-sobre-mi" class="lista__h2">{{ titulo('sobre-mi') }}</h2>
      <PanelPerfil :nodo="centro" :grafo="grafo" :nivel="3" titulo-id="lista-perfil" :interactivo="false" :con-pie="false" />
    </section>

    <section class="lista__seccion" aria-labelledby="lista-h-conocimientos">
      <h2 id="lista-h-conocimientos" class="lista__h2">{{ titulo('conocimientos') }}</h2>
      <ul class="lista__tec">
        <li v-for="t in tecnologias" :key="t.id" class="pn-chip">
          <img :src="t.datos.logo" alt="" /> {{ t.etiqueta }}
        </li>
      </ul>
    </section>

    <section class="lista__seccion" aria-labelledby="lista-h-historia">
      <h2 id="lista-h-historia" class="lista__h2">{{ titulo('historia') }}</h2>
      <ol class="lista__grilla">
        <li v-for="h in hitos" :key="h.id" class="lista__item lista__item--hito">
          <PanelHito :nodo="h" :grafo="grafo" :nivel="3" :titulo-id="idLista(h)" :interactivo="false" />
        </li>
      </ol>
    </section>

    <section class="lista__seccion" aria-labelledby="lista-h-proyectos">
      <h2 id="lista-h-proyectos" class="lista__h2">{{ titulo('proyectos') }}</h2>
      <p class="pn-texto">{{ proyectosIntro }}</p>
      <ul class="lista__grilla">
        <li v-for="p in proyectos" :key="p.id" class="lista__item lista__item--proyecto">
          <PanelProyecto :nodo="p" :grafo="grafo" :nivel="3" :titulo-id="idLista(p)" :interactivo="false" />
        </li>
      </ul>
    </section>

    <section class="lista__seccion" aria-labelledby="lista-h-intereses">
      <h2 id="lista-h-intereses" class="lista__h2">{{ titulo('intereses') }}</h2>
      <ul class="lista__grilla lista__grilla--4">
        <li v-for="i in intereses" :key="i.id" class="lista__item lista__item--interes">
          <PanelInteres :nodo="i" :grafo="grafo" :nivel="3" :titulo-id="idLista(i)" :interactivo="false" />
        </li>
      </ul>
    </section>

    <section class="lista__seccion" aria-labelledby="lista-h-contacto">
      <h2 id="lista-h-contacto" class="lista__h2">{{ titulo('contacto') }}</h2>
      <div class="lista__item lista__contacto">
        <PanelContacto
          :nodo="nodoContacto"
          :grafo="grafo"
          :nivel="3"
          titulo-id="lista-contacto"
          :interactivo="false"
          :con-titulo="false"
        />
      </div>
    </section>

    <footer class="lista__pie">
      <PiePortafolio />
    </footer>
  </div>
</template>

<style scoped>
.lista {
  padding: calc(var(--bar-h) + 1.5rem) 0 3rem;
}

.lista__cabecera {
  margin-bottom: 2.5rem;
}

.lista__hola {
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--cyan);
}

.lista__titulo {
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  margin: 0.4rem 0;
}

.lista__seccion {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  margin-bottom: 3rem;
}

.lista__h2 {
  font-size: 1.6rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--glass-border);
}

.lista__tec {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.lista__grilla {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.25rem;
}

.lista__grilla--4 {
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
}

.lista__item {
  padding: 1.25rem;
  border-radius: 16px;
  background: rgba(14, 10, 38, 0.7);
  border: 1px solid var(--glass-border);
  border-left: 3px solid var(--c, var(--c-seccion));
}

.lista__item--hito { --c: var(--c-hito); }
.lista__item--proyecto { --c: var(--c-proyecto); }
.lista__item--interes { --c: var(--c-interes); }

.lista__contacto {
  max-width: 640px;
}

.lista__pie {
  margin-top: 1rem;
}
</style>
```

- [ ] **Step 2: Actualizar `src/App.vue` (archivo completo)**

```vue
<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { mdiFormatListBulleted, mdiGraphOutline } from '@mdi/js'
import AuroraBackground from '@/components/ui/AuroraBackground.vue'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import BarraSuperior from '@/components/red/BarraSuperior.vue'
import IntroCentro from '@/components/red/IntroCentro.vue'
import RedNodos from '@/components/red/RedNodos.vue'
import PanelDetalle from '@/components/red/PanelDetalle.vue'
import VistaLista from '@/components/red/VistaLista.vue'
import { grafo } from '@/grafo/datos'
import { alActivar, alEscape } from '@/grafo/estado'

const estado = ref({ expandida: null, seleccion: null })
const red = ref(null)
const vista = ref(location.hash === '#lista' ? 'lista' : 'red')

const nodoSeleccionado = computed(() => (estado.value.seleccion ? grafo.porId.get(estado.value.seleccion) : null))

function activar(id) {
  estado.value = alActivar(grafo, estado.value, id)
}

function cerrarPanel() {
  const id = estado.value.seleccion
  estado.value = alEscape(estado.value)
  if (id) red.value?.enfocar(id)
}

function irAlInicio() {
  estado.value = { expandida: null, seleccion: null }
  if (vista.value === 'lista') alternarVista()
  else red.value?.recentrar()
}

function leerHash() {
  vista.value = location.hash === '#lista' ? 'lista' : 'red'
  if (vista.value === 'lista') {
    estado.value = { expandida: null, seleccion: null }
    window.scrollTo(0, 0)
  }
}

function alternarVista() {
  if (vista.value === 'red') {
    location.hash = 'lista'
  } else {
    history.pushState(null, '', location.pathname + location.search)
    leerHash()
  }
}

function teclaGlobal(e) {
  if (e.key !== 'Escape' || vista.value !== 'red') return
  if (estado.value.seleccion) cerrarPanel()
  else estado.value = alEscape(estado.value)
}

onMounted(() => {
  window.addEventListener('keydown', teclaGlobal)
  window.addEventListener('hashchange', leerHash)
  window.addEventListener('popstate', leerHash)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', teclaGlobal)
  window.removeEventListener('hashchange', leerHash)
  window.removeEventListener('popstate', leerHash)
})
</script>

<template>
  <div class="fondo" aria-hidden="true"><AuroraBackground /></div>

  <BarraSuperior :mostrar-recentrar="vista === 'red'" @inicio="irAlInicio" @recentrar="red?.recentrar()">
    <AppButton variant="secondary" @click="alternarVista">
      <IconSvg :path="vista === 'red' ? mdiFormatListBulleted : mdiGraphOutline" :size="18" />
      <span class="barra__txt">{{ vista === 'red' ? 'Vista lista' : 'Volver a la red' }}</span>
    </AppButton>
  </BarraSuperior>

  <main v-if="vista === 'red'" class="app app--red">
    <IntroCentro />
    <RedNodos
      ref="red"
      :grafo="grafo"
      :expandida="estado.expandida"
      :seleccion="estado.seleccion"
      @activar="activar"
    />
    <PanelDetalle
      v-if="nodoSeleccionado"
      :nodo="nodoSeleccionado"
      :grafo="grafo"
      @cerrar="cerrarPanel"
      @activar="activar"
    />
  </main>

  <main v-else class="app">
    <VistaLista :grafo="grafo" />
  </main>
</template>

<style scoped>
.fondo {
  position: fixed;
  inset: 0;
  z-index: 0;
}

.app {
  position: relative;
  z-index: 1;
}

.app--red {
  position: fixed;
  inset: 0;
  overflow: hidden;
}

@media (max-width: 520px) {
  .barra__txt {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
  }
}
</style>
```

Nota: el `<span class="barra__txt">` vive en el slot, así que su regla de ocultar en pantallas angostas debe estar en `App.vue` (los estilos scoped de `BarraSuperior` no alcanzan contenido del slot).

- [ ] **Step 3: Verificar**

Run: `npm test` → 54 passed. Run: `npm run build` → sin advertencias.
Navegador: "Vista lista" cambia la URL a `#lista` y muestra todo en orden (perfil, 12 conocimientos, 7 hitos, intro + 6 proyectos, 4 intereses, contacto, pie); "Volver a la red" vuelve y quita el hash; abrir `/#lista` directo carga la lista; el botón Atrás del navegador alterna entre ambas; en la lista el foco y la lectura con Tab siguen el orden; en 375 px la grilla es de una columna; sin errores de consola.

- [ ] **Step 4: Commit**

```bash
git add src/components/red/VistaLista.vue src/App.vue
git commit -m "feat: vista lista con todo el contenido y estado en la URL

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 9: README, metadatos y verificación final

**Files:**
- Modify: `README.md`, `index.html`

- [ ] **Step 1: Actualizar la descripción en `index.html`**

Cambiar el `content` del meta `description` por:

```html
    <meta name="description" content="Portafolio de Simón Bustamante: Ingeniero en Informática y desarrollador Full Stack, presentado como una red de conocimientos interactiva." />
```

- [ ] **Step 2: Reemplazar `README.md`**

```markdown
# Portafolio — Simón Bustamante (versión "Red de nodos")

Portafolio personal presentado como un **grafo de conocimiento interactivo**: Simón al centro, las secciones como nodos que se despliegan en proyectos, hitos, tecnologías e intereses, y un panel con el detalle de cada uno. Incluye una **Vista lista** (`#lista`) para leer todo de corrido.

## Requisitos

- Node.js ≥ 20.19

## Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala dependencias |
| `npm run dev` | Servidor de desarrollo en http://localhost:5173 |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve `dist/` localmente |
| `npm test` | Ejecuta las pruebas (Vitest) |

## Estructura

| Ruta | Contenido |
|---|---|
| `src/data/` | Todo el contenido (perfil, conocimientos, historia, proyectos, intereses, contacto, footer, navegación, logos) |
| `src/grafo/` | `construirGrafo` (datos → nodos y enlaces), reglas de estado, medidas, simulación `d3-force` y pan/zoom |
| `src/components/red/` | Red SVG, nodos, barra, introducción, panel de detalle, vista lista |
| `src/components/red/paneles/` | Contenido de cada tipo de panel |
| `src/components/ui/` | Botón, ícono y fondo animado |
| `tests/` | Pruebas de datos, grafo, estado, medidas y utilidades |

## Cómo se usa

- Clic en una sección para desplegarla; clic de nuevo o **Esc** para plegarla.
- Clic en un elemento para abrir su panel; **Esc** o ✕ lo cierra.
- Arrastra nodos, arrastra el fondo para moverte y usa la rueda (o pellizca) para hacer zoom. "Recentrar" vuelve a la vista inicial.
- Con teclado: **Tab** recorre los nodos, **Enter** los abre.
- Al abrir un proyecto se iluminan sus tecnologías; al abrir una tecnología, los proyectos donde se usó.

## Contacto

El formulario usa EmailJS y un botón de WhatsApp. Si EmailJS responde "Invalid grant", hay que reconectar la cuenta de Gmail en el panel de EmailJS (Email Services).

## Publicación

Es una SPA estática: publica la carpeta `dist/`. La vista lista usa `#lista`, así que no requiere configuración de rutas en el hosting.
```

- [ ] **Step 3: Verificación final**

Run: `npm test` → 54 passed. Run: `npm run build` → sin advertencias.
Navegador (desktop y 375 px): recorrer los 6 tipos de panel, expandir cada sección, resaltado proyecto ↔ tecnología, arrastre, zoom, recentrar, Vista lista y regreso, teclado (Tab/Enter/Esc), reducir movimiento (sin flotación, texto completo), sin errores de consola. Contar en la Vista lista: 12 conocimientos, 7 hitos, 6 proyectos, 4 intereses. No enviar correos.

- [ ] **Step 4: Commit**

```bash
git add README.md index.html
git commit -m "docs: README y metadatos de la versión Red de nodos

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```
