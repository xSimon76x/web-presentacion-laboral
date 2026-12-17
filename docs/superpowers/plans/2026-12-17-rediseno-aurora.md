# Rediseño Aurora — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reescribir la web de presentación laboral como una sola página Vue 3 + Vite con el estilo "Aurora" (oscuro, degradados animados), conservando todo el contenido visible actual.

**Architecture:** Proyecto Vite + Vue 3 (`<script setup>`), sin router ni librería de UI. El contenido vive en módulos de `src/data/`; cada sección de la página es un componente en `src/components/sections/`; las piezas visuales reutilizables están en `src/components/ui/` y la lógica de animación en `src/composables/`. Estilos con CSS propio basado en variables (`src/styles/tokens.css`).

**Tech Stack:** Vue 3.5, Vite 8, @vitejs/plugin-vue 6, Vitest 5 (solo pruebas de lógica pura), @emailjs/browser 5, @mdi/js 7 (rutas SVG de íconos).

**Spec:** `docs/superpowers/specs/2026-12-17-rediseno-aurora-design.md`

## Global Constraints

- Rama de trabajo: `rediseno-aurora`. No tocar `master`.
- Contenido: se copia literalmente desde la web actual (incluidas faltas de ortografía). No reescribir textos. Única excepción aprobada: el footer "Tecnologías usadas" pasa a "Vue 3" y "Vite"; la línea nueva del inicio "Ingeniero en Informática · Desarrollador en Asicom SA"; el mensaje de error del formulario "Ocurrió un problema al enviar el correo".
- Colores (tokens): `--bg #070a18`, `--bg-alt #0b1020`, `--violet #8b5cf6`, `--cyan #22d3ee`, `--pink #ec4899`, `--text #e8ecff`, `--text-muted #a5b0d6`, `--grad linear-gradient(90deg, #8b5cf6, #22d3ee)`, `--glass-bg rgba(255,255,255,.05)`, `--glass-border rgba(255,255,255,.12)`, `--radius 16px`.
- Tipografía: títulos Space Grotesk (600/700), texto Inter (400/500/600), Google Fonts con `display=swap`.
- Animaciones permitidas: aurora + estrellas, frase que se escribe una vez, luz que sigue al cursor (solo puntero fino), tarjetas 3D con borde giratorio (solo Historia y Proyectos), aparición al hacer scroll, línea de tiempo que se dibuja, foto con anillo y tecnologías flotando. **No** contadores.
- `prefers-reduced-motion: reduce` apaga todas las animaciones y muestra el contenido completo.
- Inclinación 3D, botón magnético y luz de cursor solo con `(hover: hover) and (pointer: fine)`.
- Celular: breakpoint del menú a 960 px; diseño de una columna bajo 900 px.
- No enviar correos reales por EmailJS al probar.
- Todos los commits terminan con la línea `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Comandos en Git Bash desde la raíz del repo: `C:/Users/Developer Job/Documents/Proyectos/Personal/web-presentacion-laboral`.

## Mapa de archivos

| Archivo | Responsabilidad |
|---|---|
| `index.html` | HTML base de Vite, fuentes, título |
| `vite.config.js` | Plugin Vue, alias `@`, configuración de Vitest |
| `package.json` | Scripts `dev`, `build`, `preview`, `test` |
| `src/main.js` | Monta la app e importa estilos globales |
| `src/App.vue` | Compone NavBar, secciones y footer |
| `src/styles/tokens.css` | Variables de diseño |
| `src/styles/base.css` | Reset, utilidades (`.container`, `.section`, `.shimmer`, `[data-reveal]`), reduced motion |
| `src/data/logos.js` | Imports de logos de tecnologías (compartido) |
| `src/data/navegacion.js` | Ítems del menú (id de ancla + título) |
| `src/data/perfil.js` | Datos personales, frase del inicio, redes |
| `src/data/conocimientos.js` | 9 tecnologías |
| `src/data/historia.js` | 6 hitos |
| `src/data/proyectos.js` | Intro, aviso de confidencialidad, 5 proyectos |
| `src/data/intereses.js` | 3 intereses |
| `src/data/contacto.js` | Config EmailJS, mapa, textos del formulario |
| `src/data/footer.js` | Situación actual, tecnologías usadas, copyright |
| `src/utils/validarContacto.js` | Validación pura del formulario |
| `src/composables/useReducedMotion.js` | `prefersReducedMotion()`, `hasFinePointer()` |
| `src/composables/useReveal.js` | Aparición en cascada con IntersectionObserver |
| `src/composables/useTilt.js` | Inclinación 3D por puntero |
| `src/composables/useTypewriter.js` | Escritura única + funciones puras `totalChars`, `typedLines`, `splitHighlight` |
| `src/composables/useCursorGlow.js` | Luz que sigue al cursor |
| `src/composables/useActiveSection.js` | Sección visible para el menú |
| `src/components/ui/*.vue` | `IconSvg`, `SectionTitle`, `GlassCard`, `TiltCard`, `AppButton`, `AuroraBackground` |
| `src/components/sections/*.vue` | `NavBar`, `Hero`, `SobreMi`, `Conocimientos`, `Historia`, `Proyectos`, `Intereses`, `Contacto`, `SiteFooter` |
| `tests/*.test.js` | Pruebas Vitest de datos, typewriter y validación |

---

### Task 1: Migrar la base a Vite + Vue 3

**Files:**
- Delete: `public/webviewer/`, `public/img/`, `public/index.html`, `src/router/`, `src/store/`, `src/plugins/`, `src/views/`, `src/components/` (todo lo antiguo), `src/registerServiceWorker.js`, `src/assets/css/`, `src/App.vue`, `src/main.js`, `babel.config.js`, `vue.config.js`, `.browserslistrc`, `package-lock.json`
- Create: `package.json` (reemplazo), `index.html`, `vite.config.js`, `src/main.js`, `src/App.vue`, `src/styles/tokens.css`, `src/styles/base.css`
- Keep: `src/assets/img/**`, `src/assets/logo.png`, `src/assets/logo.svg`, `src/assets/document/**`, `src/assets/ideas/**`, `public/favicon.ico`, `public/robots.txt`

**Interfaces:**
- Produces: alias `@` → `src/`; clases globales `.container`, `.section`, `.section--alt`, `.shimmer`, `[data-reveal]` + `.is-visible`, `.sr-only`; variables CSS de Global Constraints más `--font-title`, `--font-body`, `--nav-h: 68px`, `--container: 1120px`.

- [ ] **Step 1: Borrar lo antiguo**

```bash
git rm -r -q -f public/webviewer public/img public/index.html src/router src/store src/plugins src/views src/components src/registerServiceWorker.js src/assets/css src/App.vue src/main.js babel.config.js vue.config.js .browserslistrc package-lock.json
rm -rf node_modules
```

- [ ] **Step 2: Escribir `package.json`**

```json
{
  "name": "web-presentacion-laboral",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run"
  }
}
```

- [ ] **Step 3: Instalar dependencias**

```bash
npm install vue@^3.5.0 @emailjs/browser@^5.0.0 @mdi/js@^7.4.47
npm install -D vite@^8.0.0 @vitejs/plugin-vue@^6.0.0 vitest@^5.0.0
```

Expected: instala sin errores ni compilaciones nativas.

- [ ] **Step 4: Escribir `vite.config.js`**

```js
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.js'],
  },
})
```

- [ ] **Step 5: Escribir `index.html`**

```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Portafolio de Simón Bustamante: Ingeniero en Informática, diseño y desarrollo software." />
    <meta name="theme-color" content="#070a18" />
    <link rel="icon" href="/favicon.ico" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@600;700&display=swap"
    />
    <title>Simon Bustamante | Portafolio</title>
  </head>
  <body>
    <noscript>Esta web necesita JavaScript para funcionar.</noscript>
    <div id="app"></div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

- [ ] **Step 6: Escribir `src/styles/tokens.css`**

```css
:root {
  --bg: #070a18;
  --bg-alt: #0b1020;
  --violet: #8b5cf6;
  --cyan: #22d3ee;
  --pink: #ec4899;
  --text: #e8ecff;
  --text-muted: #a5b0d6;
  --grad: linear-gradient(90deg, #8b5cf6, #22d3ee);
  --glass-bg: rgba(255, 255, 255, 0.05);
  --glass-border: rgba(255, 255, 255, 0.12);
  --radius: 16px;
  --font-title: 'Space Grotesk', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --nav-h: 68px;
  --container: 1120px;
}
```

- [ ] **Step 7: Escribir `src/styles/base.css`**

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: var(--nav-h);
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 1rem;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

h1, h2, h3, h4 {
  font-family: var(--font-title);
  line-height: 1.15;
  margin: 0;
}

p, ul, ol {
  margin: 0;
}

ul, ol {
  padding: 0;
  list-style: none;
}

img {
  max-width: 100%;
  display: block;
}

a {
  color: var(--cyan);
  text-decoration: none;
}

button, input, textarea {
  font: inherit;
  color: inherit;
}

:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: 3px;
  border-radius: 6px;
}

::selection {
  background: rgba(139, 92, 246, 0.45);
}

body::-webkit-scrollbar {
  width: 8px;
  background: var(--bg);
}

body::-webkit-scrollbar-thumb {
  border-radius: 12px;
  background: linear-gradient(var(--violet), var(--cyan));
}

.container {
  width: min(100% - 2.5rem, var(--container));
  margin-inline: auto;
}

.section {
  position: relative;
  padding: 6.5rem 0;
}

.section--alt {
  background: var(--bg-alt);
}

.shimmer {
  background: linear-gradient(90deg, #c4b5fd, #67e8f9, #f9a8d4, #c4b5fd);
  background-size: 300% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: shimmer 6s linear infinite;
}

@keyframes shimmer {
  to {
    background-position: 300% 0;
  }
}

[data-reveal] {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.7s ease, transform 0.7s ease;
  transition-delay: var(--reveal-delay, 0ms);
}

[data-reveal].is-visible {
  opacity: 1;
  transform: none;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0ms !important;
  }

  [data-reveal] {
    opacity: 1;
    transform: none;
  }
}
```

- [ ] **Step 8: Escribir `src/main.js` y un `src/App.vue` provisorio**

`src/main.js`:

```js
import { createApp } from 'vue'
import App from './App.vue'
import './styles/tokens.css'
import './styles/base.css'

createApp(App).mount('#app')
```

`src/App.vue` (provisorio, se reemplaza en Task 5):

```vue
<template>
  <main class="container section">
    <h1 class="shimmer">Rediseño Aurora</h1>
  </main>
</template>
```

- [ ] **Step 9: Verificar build, pruebas y servidor**

Run: `npm run build`
Expected: termina con `✓ built in ...` y crea `dist/`.

Run: `npx vitest run --passWithNoTests`
Expected: sale con código 0 ("No test files found").

Run (en segundo plano): `npm run dev` y abre `http://localhost:5173`.
Expected: fondo azul noche con el título "Rediseño Aurora" con brillo de colores. Detén el servidor.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -q -m "chore: migrar la base a Vite + Vue 3 y quitar Vue CLI, Vuetify y PDFTron

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: Módulos de contenido (`src/data/`)

**Files:**
- Create: `src/data/logos.js`, `src/data/navegacion.js`, `src/data/perfil.js`, `src/data/conocimientos.js`, `src/data/historia.js`, `src/data/proyectos.js`, `src/data/intereses.js`, `src/data/contacto.js`, `src/data/footer.js`
- Test: `tests/data.test.js`

**Interfaces:**
- Produces:
  - `logos`: objeto `{ html, js, flask, mongodb, github, vue, vuetify, react, bulma, bootstrap, phaser }` con URLs de imagen.
  - `navegacion`: `Array<{ id: string, titulo: string }>`.
  - `perfil`: `{ nombreCompleto, correo, foto, saludo, frase: [string, string], nombreDestacado, rol, tecnologiasFlotantes: string[], presentacion }`; `redes`: `Array<{ nombre, url, icono }>` (icono = ruta SVG de @mdi/js).
  - `conocimientos`: `Array<{ nombre, logo }>`.
  - `historia`: `Array<{ id, titulo, sub, fecha, imagen, logo?, logoAlt?, descripcion, enlace?: { url, texto, icono } }>`.
  - `proyectosIntro: string`, `avisoConfidencial: string`, `proyectos: Array<{ id, titulo, imagen, descripcion, tecnologias: Array<{ nombre, logo }>, accion: { tipo: 'confidencial' | 'repositorio' | 'sitio', url?: string } }>`.
  - `intereses`: `Array<{ id, titulo, icono, descripcion }>`.
  - `contacto`: `{ emailjs: { serviceId, templateId, publicKey }, mapaUrl, ubicacion, etiquetas: { from_email, from_name, subject, message }, mensajes: { ok, error } }`.
  - `footer`: `{ situacionActual, tecnologiasUsadas: string[], copyright, autor }`.

- [ ] **Step 1: Escribir la prueba que falla `tests/data.test.js`**

```js
import { describe, it, expect } from 'vitest'
import { navegacion } from '@/data/navegacion'
import { perfil, redes } from '@/data/perfil'
import { conocimientos } from '@/data/conocimientos'
import { historia } from '@/data/historia'
import { proyectos, proyectosIntro, avisoConfidencial } from '@/data/proyectos'
import { intereses } from '@/data/intereses'
import { contacto } from '@/data/contacto'
import { footer } from '@/data/footer'

const esUrl = (u) => /^(https:\/\/|mailto:)/.test(u)

describe('contenido', () => {
  it('menú con las 7 secciones en orden', () => {
    expect(navegacion.map((n) => n.id)).toEqual([
      'inicio', 'sobre-mi', 'conocimientos', 'historia', 'proyectos', 'intereses', 'contacto',
    ])
  })

  it('perfil completo', () => {
    expect(perfil.nombreCompleto).toBe('Simon Iván Bustamante Venegas')
    expect(perfil.correo).toBe('simonbustamante21@gmail.com')
    expect(perfil.frase).toEqual(['Soy Simón,', 'diseño y desarrollo software.'])
    expect(perfil.frase[0]).toContain(perfil.nombreDestacado)
    expect(perfil.presentacion.length).toBeGreaterThan(200)
    expect(perfil.foto).toBeTruthy()
  })

  it('3 redes con enlaces válidos', () => {
    expect(redes.map((r) => r.nombre)).toEqual(['Linkedin', 'GitHub', 'Telefono'])
    redes.forEach((r) => {
      expect(esUrl(r.url)).toBe(true)
      expect(r.icono).toMatch(/^M/)
    })
  })

  it('9 conocimientos con logo', () => {
    expect(conocimientos).toHaveLength(9)
    conocimientos.forEach((c) => expect(c.logo).toBeTruthy())
  })

  it('6 hitos con imagen y descripción', () => {
    expect(historia).toHaveLength(6)
    historia.forEach((h) => {
      expect(h.imagen).toBeTruthy()
      expect(h.descripcion.length).toBeGreaterThan(50)
      if (h.enlace) expect(esUrl(h.enlace.url)).toBe(true)
    })
    expect(historia.filter((h) => h.enlace)).toHaveLength(2)
  })

  it('5 proyectos con acción coherente', () => {
    expect(proyectosIntro).toBeTruthy()
    expect(avisoConfidencial).toBeTruthy()
    expect(proyectos).toHaveLength(5)
    proyectos.forEach((p) => {
      expect(p.tecnologias.length).toBeGreaterThan(0)
      if (p.accion.tipo === 'confidencial') expect(p.accion.url).toBeUndefined()
      else expect(esUrl(p.accion.url)).toBe(true)
    })
    expect(proyectos.map((p) => p.accion.tipo)).toEqual([
      'confidencial', 'sitio', 'sitio', 'repositorio', 'sitio',
    ])
  })

  it('3 intereses', () => {
    expect(intereses.map((i) => i.titulo)).toEqual(['Viajar', 'Podcast', 'Videojuegos'])
  })

  it('contacto y footer', () => {
    expect(contacto.emailjs.serviceId).toBe('service_7t3unqt')
    expect(contacto.mapaUrl).toMatch(/^https:\/\/www\.google\.com\/maps\/embed/)
    expect(footer.tecnologiasUsadas).toEqual(['Vue 3', 'Vite'])
    expect(footer.copyright).toBe('Todos los derechos reservados ©2022')
  })
})
```

- [ ] **Step 2: Ejecutar y ver que falla**

Run: `npm test`
Expected: FAIL — `Failed to resolve import "@/data/navegacion"`.

- [ ] **Step 3: Escribir `src/data/logos.js`**

```js
import html from '@/assets/img/herramientas/html5.png'
import js from '@/assets/img/herramientas/js.png'
import flask from '@/assets/img/herramientas/flask.png'
import mongodb from '@/assets/img/herramientas/mongoDB.png'
import github from '@/assets/img/herramientas/github.png'
import bootstrap from '@/assets/img/herramientas/bootstrap.png'
import bulma from '@/assets/img/herramientas/bulmaCss.png'
import phaser from '@/assets/img/herramientas/phaserJS.png'
import react from '@/assets/img/herramientas/reactJS.png'
import vue from '@/assets/logo.png'
import vuetify from '@/assets/img/logo/vuetify2.0.png'

export const logos = { html, js, flask, mongodb, github, bootstrap, bulma, phaser, react, vue, vuetify }
```

- [ ] **Step 4: Escribir `src/data/navegacion.js`**

```js
export const navegacion = [
  { id: 'inicio', titulo: 'Inicio' },
  { id: 'sobre-mi', titulo: 'Sobre mí' },
  { id: 'conocimientos', titulo: 'Conocimientos' },
  { id: 'historia', titulo: 'Mi historia' },
  { id: 'proyectos', titulo: 'Proyectos' },
  { id: 'intereses', titulo: 'Intereses' },
  { id: 'contacto', titulo: 'Contacto' },
]
```

- [ ] **Step 5: Escribir `src/data/perfil.js`**

```js
import { mdiLinkedin, mdiGithub, mdiPhone } from '@mdi/js'
import foto from '@/assets/img/logo/imgPerfil.png'

export const perfil = {
  nombreCompleto: 'Simon Iván Bustamante Venegas',
  correo: 'simonbustamante21@gmail.com',
  foto,
  saludo: '¡Hola a todos!',
  frase: ['Soy Simón,', 'diseño y desarrollo software.'],
  nombreDestacado: 'Simón',
  rol: 'Ingeniero en Informática · Desarrollador en Asicom SA',
  tecnologiasFlotantes: ['Vue', 'React JS', 'Flask', 'MongoDB'],
  presentacion:
    'Desde que finalice con mi carrera en ingeniería en informatica, y estableciéndome en una empresa, para dar comienzo al mundo laboral, mi principal objetivo es conocer nuevas y actuales tecnologías ocupadas en el mercado, tanto así, que me permita desarrollarme, para crecer en el área profesional y personal, manteniendo mi motivación y rapidez por aprender cualquier tecnología y metodología, aportando mi apoyo y siempre dispuesto a ayudar.',
}

export const redes = [
  { nombre: 'Linkedin', url: 'https://www.linkedin.com/in/simon-bustamante-venegas', icono: mdiLinkedin },
  { nombre: 'GitHub', url: 'https://github.com/xSimon76x', icono: mdiGithub },
  { nombre: 'Telefono', url: 'https://wa.me/+56964621648', icono: mdiPhone },
]
```

- [ ] **Step 6: Escribir `src/data/conocimientos.js`**

```js
import { logos } from './logos'

export const conocimientos = [
  { nombre: 'HTML', logo: logos.html },
  { nombre: 'Javacript', logo: logos.js },
  { nombre: 'Flask', logo: logos.flask },
  { nombre: 'MongoDB', logo: logos.mongodb },
  { nombre: 'Github', logo: logos.github },
  { nombre: 'Vue', logo: logos.vue },
  { nombre: 'Vuetify', logo: logos.vuetify },
  { nombre: 'React JS', logo: logos.react },
  { nombre: 'Bulma Css', logo: logos.bulma },
]
```

- [ ] **Step 7: Escribir `src/data/historia.js`**

```js
import { mdiLinkedin, mdiGoogle } from '@mdi/js'
import logoDuoc from '@/assets/img/logo/Logo_DuocUC.png'
import logoUc from '@/assets/img/logo/Pontificia_universidad_catolica_de_chile - puc.png'
import logoCitt from '@/assets/img/logo/citt - duoc uc.jpg'
import logoAsicom from '@/assets/img/logo/logoAsicom.png'
import imgDuoc from '@/assets/img/fondos/duoc-sede-san-bernardo.png'
import imgUc from '@/assets/img/fondos/DI-uc.png'
import imgCitt from '@/assets/img/fondos/citt-duoc-uc2.png'
import imgAsicom from '@/assets/img/fondos/asicom.png'
import imgCoursera from '@/assets/img/fondos/curso en coursera - google cloud.jpeg'

export const historia = [
  {
    id: 0,
    titulo: 'Ingenieria en Informatica',
    sub: 'Sede San Bernardo',
    fecha: 'Mar 2018',
    imagen: imgDuoc,
    logo: logoDuoc,
    logoAlt: 'Duoc UC',
    descripcion:
      'Comienzo de carrera de ingenieria en informatica, introduciendome en el aprendizaje de bases de datos relacionales, algunos lenguajes de programación de los cuales me enfoque más, conociendo y aprendiendo metodologias de trabajo.',
  },
  {
    id: 1,
    titulo: 'Practica Laboral',
    sub: 'Departamento de Informatica',
    fecha: 'Ene 2020 - Feb 2020',
    imagen: imgUc,
    logo: logoUc,
    logoAlt: 'Pontificia Universidad Católica de Chile',
    descripcion:
      'Oportunidad de practica laboral en el departamento de informatica en la Universidad Catolica, Estuve  enfocado  en  la  actualización  de componentes programados en PHP 5, a la versión de PHP 7.0, trabajé dentro del Framework de CodeIgniter 3.',
  },
  {
    id: 2,
    titulo: 'Analítica CX',
    sub: 'Sede San Bernardo (100% remoto)',
    fecha: 'Jun 2021 - Nov 2021',
    imagen: imgCitt,
    logo: logoCitt,
    logoAlt: 'CITT Duoc UC',
    descripcion:
      'Líder del equipo web, durante el ambicioso proyecto ‘Analítica CX’, implementando el desarrollo de la plataforma con tecnologías como; Vue JS, Flask (Python), HTML, JQuery (JS), CSS y utilizando la metodología SCRUM.',
    enlace: {
      url: 'https://www.linkedin.com/posts/simon-bustamante-venegas_quiero-compartir-el-orgullo-que-me-hace-sentir-activity-6877388888483090432-cy07',
      texto: 'Publicación en Linkedin',
      icono: mdiLinkedin,
    },
  },
  {
    id: 3,
    titulo: 'Egreso en Ingeniería en Informática',
    sub: 'Sede San Bernardo',
    fecha: 'Dic 2021',
    imagen: imgDuoc,
    logo: logoDuoc,
    logoAlt: 'Duoc UC',
    descripcion:
      'Finalización de carrera profesional en el instituto Duoc UC, adquiriendo habilidades tanto tecnicas como *blandas* para poner en practica, y con cierta experiencia en el desarrollo web, gracias al proyecto entre el Citt (Duoc UC) y Xentric SA.',
  },
  {
    id: 4,
    titulo: 'Desarrollador Jr',
    sub: 'Asicom SA',
    fecha: 'Abr 2022 - Presente',
    imagen: imgAsicom,
    logo: logoAsicom,
    logoAlt: 'Asicom',
    descripcion:
      'Desarrollo de software, enfocado en el flujo de créditos hipotecarios de entidades bancarias, basado en las tecnologías de; React, TypeScript, Django Framework y PostgreSQL. Gestionando el trabajo, aplicando Metodologías Agiles (Kanban) con el apoyo de Jira.',
  },
  {
    id: 5,
    titulo: 'Architecting with Google Compute Engine',
    sub: 'Curso de Coursera',
    fecha: 'May 2022',
    imagen: imgCoursera,
    descripcion:
      "Exploración en la implementación de componentes, de la infraestructura del servicio de 'Google Cloud Platform', como; redes, Virtual Machines, Servicios de aplicaciones, Bases de datos, entre otros.",
    enlace: {
      url: 'https://coursera.org/verify/specialization/AWR5UJVBKANY',
      texto: 'Visualizar certificado',
      icono: mdiGoogle,
    },
  },
]
```

- [ ] **Step 8: Escribir `src/data/proyectos.js`**

```js
import { logos } from './logos'
import imgXentric from '@/assets/img/fondProyect/xentric1.png'
import imgRick from '@/assets/img/fondProyect/rickandmorty.png'
import imgJuego from '@/assets/img/fondProyect/JuegoBasico.png'
import imgClima from '@/assets/img/fondProyect/web-clima.png'
import imgPokemon from '@/assets/img/fondProyect/pokemon.png'

export const proyectosIntro =
  'Aqui se veran algunos de los proyectos, en donde por un lado he desarrollado, y otros de los cuales he participado.'

export const avisoConfidencial =
  'Por razones de confidencialidad no es posible navegar en la plataforma web libremente'

export const proyectos = [
  {
    id: 1,
    titulo: 'Analítica CX',
    imagen: imgXentric,
    descripcion:
      'Participación en el proyecto enfocado en la creacion de una plataforma web, con el fin de visualizar, apoyar y mejorar el rendimiento de los agentes de ciertos call center. Entre ello usando la libreria ChartJS para mostrar los diversos KPI, y utilizando herramientas como python, flask, Html5, js y css.',
    tecnologias: [
      { nombre: 'Flask', logo: logos.flask },
      { nombre: 'MongoDB', logo: logos.mongodb },
      { nombre: 'Bootstrap', logo: logos.bootstrap },
      { nombre: 'JavaScript', logo: logos.js },
    ],
    accion: { tipo: 'confidencial' },
  },
  {
    id: 2,
    titulo: "Aplicación de 'Rick and Morty'",
    imagen: imgRick,
    descripcion:
      "Plataforma web realizada en base al aprendizaje del consumo de una API externa (The Rick and Morty API), esto realizado en el framework de Vue js 2.0, utilizando de Vuex la libreria 'createStore' para agregar los states, mutations y las actions, en el desarrollo del mismo.",
    tecnologias: [
      { nombre: 'Vue', logo: logos.vue },
      { nombre: 'JavaScript', logo: logos.js },
    ],
    accion: { tipo: 'sitio', url: 'https://web-rick-and-morty.netlify.app' },
  },
  {
    id: 3,
    titulo: 'Juego basico con JS',
    imagen: imgJuego,
    descripcion:
      'Un juego realizado en el framework de Phaser, el cual su desarrollo esta basado en HTML5 y Javascript. Para esto, estuve siguiendo un curso en udemy, el cual me ayudo a aprender y realizar este proyecto. Para comenzar a probarlo, puede visitar el sitio.',
    tecnologias: [
      { nombre: 'Phaser', logo: logos.phaser },
      { nombre: 'JavaScript', logo: logos.js },
    ],
    accion: { tipo: 'sitio', url: 'https://atlantisjs.netlify.app' },
  },
  {
    id: 4,
    titulo: 'Web del clima',
    imagen: imgClima,
    descripcion:
      "Un desarrollo en base a un mock up que entrego la web de devchallenges.io, junto con la api de 'metaweather' que se uso. Dicha aplicacion web, esta desarrollada en React JS, en donde estuve aprendiendo sobre Hooks, props, router dom, entre otros vistos en un curso en udemy. Solo ejecución local.",
    tecnologias: [
      { nombre: 'React JS', logo: logos.react },
      { nombre: 'Bulma Css', logo: logos.bulma },
      { nombre: 'JavaScript', logo: logos.js },
    ],
    accion: { tipo: 'repositorio', url: 'https://github.com/xSimon76x/app-clima-localizacion.git' },
  },
  {
    id: 5,
    titulo: 'Aplicación de Pokemon',
    imagen: imgPokemon,
    descripcion:
      'Una aplicación web que busca visualizar una lista de Pokémon, para generar una cierta cantidad de funciones respecto a esto, que desembocarían en ver su detalle al cliquear en su tarjeta. Dicho desarrollo se basó en la Api llamada “PokeAPI”, que fue consumida en el ambiente de React JS.',
    tecnologias: [
      { nombre: 'React JS', logo: logos.react },
      { nombre: 'Bootstrap', logo: logos.bootstrap },
      { nombre: 'JavaScript', logo: logos.js },
    ],
    accion: { tipo: 'sitio', url: 'https://app-web-pokemon.netlify.app' },
  },
]
```

- [ ] **Step 9: Escribir `src/data/intereses.js`**

```js
import { mdiAirplane, mdiMicrophone, mdiGamepadVariant } from '@mdi/js'

export const intereses = [
  {
    id: 1,
    titulo: 'Viajar',
    icono: mdiAirplane,
    descripcion:
      'Uno de mis mayores intereses es viajar, por lo cual, a lo largo de mi vida he recorrido gran parte de chile, y algunos sectores de argentina. Sin embargo, y en relación a esto, uno de mis sueños es viajar al extranjero, y posteriormente establecerme trabajando.',
  },
  {
    id: 2,
    titulo: 'Podcast',
    icono: mdiMicrophone,
    descripcion:
      'Desde hace un par de años, me encuentro realizando junto a unos amigos, un programa en donde comentamos temas como; juegos, noticias de relevancia, anime, etc.',
  },
  {
    id: 3,
    titulo: 'Videojuegos',
    icono: mdiGamepadVariant,
    descripcion:
      'Los videojuegos han sido un gran foco de entretención en mi vida, pasando por juegos competitivos, de historias u otros. Así bien, en un futuro me gustaría formar parte de algún proyecto dedicado a esto.',
  },
]
```

- [ ] **Step 10: Escribir `src/data/contacto.js`**

```js
export const contacto = {
  emailjs: {
    serviceId: 'service_7t3unqt',
    templateId: 'template_3ndzi0v',
    publicKey: 'user_Zhl3cik28OOAZvafOvRYu',
  },
  ubicacion: 'Buin, Región Metropolitana',
  mapaUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26545.60258816497!2d-70.76377280365372!3d-33.72963571445844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9663210c269fb48f%3A0x1b1f7184e32f4c9d!2sBuin%2C%20Regi%C3%B3n%20Metropolitana!5e0!3m2!1ses-419!2scl!4v1644557947568!5m2!1ses-419!2scl',
  etiquetas: {
    from_email: 'Ingrese su correo',
    from_name: 'Ingrese su nombre',
    subject: 'Ingrese un tema',
    message: 'Mensaje',
  },
  mensajes: {
    ok: 'Tu correo ha sido enviado a Simon Bustamante Venegas',
    error: 'Ocurrió un problema al enviar el correo',
  },
}
```

- [ ] **Step 11: Escribir `src/data/footer.js`**

```js
export const footer = {
  situacionActual:
    'Actualmente me encuentro enfocado en mi cargo laboral, en donde estoy aprendiendo sobre flujos de créditos hipotecarios, y nuevas tecnologías para seguir estudiando o complementando, tales como; React JS, Typescript, Django Framework y PostgreSQL. En paralelo, me mantengo realizando un curso de Node JS, y de forma pendiente y con interés, en enfocarme en uno de Angular y Typescript.',
  tecnologiasUsadas: ['Vue 3', 'Vite'],
  copyright: 'Todos los derechos reservados ©2022',
  autor: 'Simon Ivan Bustamante Venegas',
}
```

- [ ] **Step 12: Ejecutar las pruebas**

Run: `npm test`
Expected: PASS — 8 pruebas en `tests/data.test.js`.

- [ ] **Step 13: Commit**

```bash
git add src/data tests/data.test.js
git commit -q -m "feat: separar el contenido de la web en módulos de datos

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 3: Composables de animación

**Files:**
- Create: `src/composables/useReducedMotion.js`, `src/composables/useReveal.js`, `src/composables/useTilt.js`, `src/composables/useTypewriter.js`, `src/composables/useCursorGlow.js`, `src/composables/useActiveSection.js`
- Test: `tests/typewriter.test.js`

**Interfaces:**
- Produces:
  - `prefersReducedMotion(): boolean`, `hasFinePointer(): boolean`
  - `useReveal(rootRef: Ref<HTMLElement>, { stagger = 90 } = {}): void` — añade `.is-visible` y `--reveal-delay` a cada `[data-reveal]` dentro de la raíz.
  - `useTilt(elRef: Ref<HTMLElement>, { max = 10 } = {}): void` — escribe `--rx`/`--ry` (en `deg`) en el elemento.
  - `totalChars(lines: string[]): number`, `typedLines(lines: string[], count: number): string[]`, `splitHighlight(text: string, word: string, fullLine: string): Array<{ texto: string, destacado: boolean }>`, `useTypewriter(lines: string[], { speed = 45, startDelay = 400 } = {}): { lineas: ComputedRef<string[]>, terminado: ComputedRef<boolean> }`
  - `useCursorGlow(areaRef: Ref<HTMLElement>): void` — añade clase `glow-on` y escribe `--gx`/`--gy` (px).
  - `useActiveSection(ids: string[]): Ref<string>`

- [ ] **Step 1: Escribir la prueba que falla `tests/typewriter.test.js`**

```js
import { describe, it, expect } from 'vitest'
import { totalChars, typedLines, splitHighlight } from '@/composables/useTypewriter'

const frase = ['Soy Simón,', 'diseño y desarrollo software.']

describe('totalChars', () => {
  it('suma los caracteres de todas las líneas', () => {
    expect(totalChars(frase)).toBe(10 + 29)
  })
})

describe('typedLines', () => {
  it('con 0 caracteres muestra una línea vacía', () => {
    expect(typedLines(frase, 0)).toEqual([''])
  })
  it('escribe dentro de la primera línea', () => {
    expect(typedLines(frase, 7)).toEqual(['Soy Sim'])
  })
  it('al completar la primera línea no abre la segunda', () => {
    expect(typedLines(frase, 10)).toEqual(['Soy Simón,'])
  })
  it('pasa a la segunda línea', () => {
    expect(typedLines(frase, 12)).toEqual(['Soy Simón,', 'di'])
  })
  it('con el total o más muestra todo', () => {
    expect(typedLines(frase, 39)).toEqual(frase)
    expect(typedLines(frase, 100)).toEqual(frase)
  })
})

describe('splitHighlight', () => {
  it('sin llegar a la palabra no destaca nada', () => {
    expect(splitHighlight('Soy ', 'Simón', 'Soy Simón,')).toEqual([{ texto: 'Soy ', destacado: false }])
  })
  it('destaca la parte escrita de la palabra', () => {
    expect(splitHighlight('Soy Si', 'Simón', 'Soy Simón,')).toEqual([
      { texto: 'Soy ', destacado: false },
      { texto: 'Si', destacado: true },
    ])
  })
  it('separa antes, palabra y después', () => {
    expect(splitHighlight('Soy Simón,', 'Simón', 'Soy Simón,')).toEqual([
      { texto: 'Soy ', destacado: false },
      { texto: 'Simón', destacado: true },
      { texto: ',', destacado: false },
    ])
  })
  it('línea sin la palabra queda igual', () => {
    expect(splitHighlight('diseño', 'Simón', 'diseño y desarrollo software.')).toEqual([
      { texto: 'diseño', destacado: false },
    ])
  })
})
```

- [ ] **Step 2: Ejecutar y ver que falla**

Run: `npm test`
Expected: FAIL — `Failed to resolve import "@/composables/useTypewriter"`.

- [ ] **Step 3: Escribir `src/composables/useReducedMotion.js`**

```js
export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function hasFinePointer() {
  return typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches
}
```

- [ ] **Step 4: Escribir `src/composables/useTypewriter.js`**

```js
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion } from './useReducedMotion'

export function totalChars(lines) {
  return lines.reduce((n, l) => n + l.length, 0)
}

export function typedLines(lines, count) {
  const out = []
  let rest = Math.max(0, count)
  for (const line of lines) {
    if (rest <= 0 && out.length) break
    out.push(line.slice(0, rest))
    rest -= line.length
  }
  return out
}

export function splitHighlight(text, word, fullLine) {
  const idx = fullLine.indexOf(word)
  if (idx < 0 || text.length <= idx) return [{ texto: text, destacado: false }]
  return [
    { texto: text.slice(0, idx), destacado: false },
    { texto: text.slice(idx, idx + word.length), destacado: true },
    { texto: text.slice(idx + word.length), destacado: false },
  ].filter((p) => p.texto)
}

export function useTypewriter(lines, { speed = 45, startDelay = 400 } = {}) {
  const total = totalChars(lines)
  const count = ref(0)
  let delay
  let timer

  onMounted(() => {
    if (prefersReducedMotion()) {
      count.value = total
      return
    }
    delay = setTimeout(() => {
      timer = setInterval(() => {
        count.value += 1
        if (count.value >= total) clearInterval(timer)
      }, speed)
    }, startDelay)
  })

  onBeforeUnmount(() => {
    clearTimeout(delay)
    clearInterval(timer)
  })

  return {
    lineas: computed(() => typedLines(lines, count.value)),
    terminado: computed(() => count.value >= total),
  }
}
```

- [ ] **Step 5: Ejecutar las pruebas**

Run: `npm test`
Expected: PASS — 10 pruebas nuevas en `tests/typewriter.test.js` (más las 8 de datos).

- [ ] **Step 6: Escribir `src/composables/useReveal.js`**

```js
import { onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion } from './useReducedMotion'

export function useReveal(rootRef, { stagger = 90 } = {}) {
  let observer

  onMounted(() => {
    const root = rootRef.value
    if (!root) return
    const items = [...root.querySelectorAll('[data-reveal]')]
    if (root.hasAttribute('data-reveal')) items.unshift(root)

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'))
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        let i = 0
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.style.setProperty('--reveal-delay', `${i * stagger}ms`)
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
          i += 1
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    items.forEach((el) => observer.observe(el))
  })

  onBeforeUnmount(() => observer?.disconnect())
}
```

- [ ] **Step 7: Escribir `src/composables/useTilt.js`**

```js
import { onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion, hasFinePointer } from './useReducedMotion'

export function useTilt(elRef, { max = 10 } = {}) {
  let el

  const move = (e) => {
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${(x * max * 2).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${(-y * max * 2).toFixed(2)}deg`)
  }

  const leave = () => {
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  onMounted(() => {
    el = elRef.value
    if (!el || prefersReducedMotion() || !hasFinePointer()) return
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
  })

  onBeforeUnmount(() => {
    el?.removeEventListener('pointermove', move)
    el?.removeEventListener('pointerleave', leave)
  })
}
```

- [ ] **Step 8: Escribir `src/composables/useCursorGlow.js`**

```js
import { onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion, hasFinePointer } from './useReducedMotion'

export function useCursorGlow(areaRef) {
  let el

  const move = (e) => {
    const r = el.getBoundingClientRect()
    el.style.setProperty('--gx', `${e.clientX - r.left}px`)
    el.style.setProperty('--gy', `${e.clientY - r.top}px`)
  }

  onMounted(() => {
    el = areaRef.value
    if (!el || prefersReducedMotion() || !hasFinePointer()) return
    el.classList.add('glow-on')
    el.addEventListener('pointermove', move)
  })

  onBeforeUnmount(() => el?.removeEventListener('pointermove', move))
}
```

- [ ] **Step 9: Escribir `src/composables/useActiveSection.js`**

```js
import { ref, onMounted, onBeforeUnmount } from 'vue'

export function useActiveSection(ids) {
  const active = ref(ids[0])
  let observer

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) active.value = entry.target.id
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
  })

  onBeforeUnmount(() => observer?.disconnect())
  return active
}
```

- [ ] **Step 10: Verificar build y pruebas**

Run: `npm test && npm run build`
Expected: 18 pruebas PASS y build `✓ built`.

- [ ] **Step 11: Commit**

```bash
git add src/composables tests/typewriter.test.js
git commit -q -m "feat: composables de animación (reveal, tilt, typewriter, glow, sección activa)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 4: Componentes UI reutilizables

**Files:**
- Create: `src/components/ui/IconSvg.vue`, `src/components/ui/SectionTitle.vue`, `src/components/ui/GlassCard.vue`, `src/components/ui/TiltCard.vue`, `src/components/ui/AppButton.vue`, `src/components/ui/AuroraBackground.vue`
- Modify: `src/App.vue` (vitrina temporal para revisar los componentes)

**Interfaces:**
- Consumes: `useTilt`, `prefersReducedMotion`, `hasFinePointer` (Task 3).
- Produces:
  - `<IconSvg :path="string" :size="number|string = 22" />`
  - `<SectionTitle numero="01" titulo="Sobre mí" />` (raíz con `data-reveal`)
  - `<GlassCard :as="'div'">slot</GlassCard>` (atributos y clases pasan a la raíz)
  - `<TiltCard>slot</TiltCard>`
  - `<AppButton href? variant="primary|secondary" magnetic? external? type? disabled?>slot</AppButton>` — con `href` renderiza `<a>`; si `external`, abre en pestaña nueva.
  - `<AuroraBackground />` — se posiciona `absolute; inset: 0` dentro de un padre `position: relative`.

- [ ] **Step 1: Escribir `src/components/ui/IconSvg.vue`**

```vue
<script setup>
defineProps({
  path: { type: String, required: true },
  size: { type: [Number, String], default: 22 },
})
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" aria-hidden="true" focusable="false" class="icon">
    <path :d="path" fill="currentColor" />
  </svg>
</template>

<style scoped>
.icon {
  display: inline-block;
  vertical-align: middle;
  flex: none;
}
</style>
```

- [ ] **Step 2: Escribir `src/components/ui/SectionTitle.vue`**

```vue
<script setup>
defineProps({
  numero: { type: String, required: true },
  titulo: { type: String, required: true },
})
</script>

<template>
  <header class="section-title" data-reveal>
    <span class="section-title__tag">{{ numero }}</span>
    <h2 class="section-title__h">{{ titulo }}</h2>
    <span class="section-title__line" aria-hidden="true"></span>
  </header>
</template>

<style scoped>
.section-title {
  text-align: center;
  margin-bottom: 3.5rem;
}

.section-title__tag {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--cyan);
}

.section-title__tag::before,
.section-title__tag::after {
  content: '';
  width: 22px;
  height: 1px;
  background: currentColor;
  opacity: 0.6;
}

.section-title__h {
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 700;
  margin: 0.5rem 0 1rem;
}

.section-title__line {
  display: block;
  width: 0;
  height: 3px;
  margin: 0 auto;
  border-radius: 3px;
  background: var(--grad);
  transition: width 0.8s ease 0.3s;
}

.section-title.is-visible .section-title__line {
  width: 56px;
}
</style>
```

- [ ] **Step 3: Escribir `src/components/ui/GlassCard.vue`**

```vue
<script setup>
defineProps({
  as: { type: String, default: 'div' },
})
</script>

<template>
  <component :is="as" class="glass">
    <slot />
  </component>
</template>

<style scoped>
.glass {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
</style>
```

- [ ] **Step 4: Escribir `src/components/ui/TiltCard.vue`**

```vue
<script setup>
import { ref } from 'vue'
import { useTilt } from '@/composables/useTilt'

const el = ref(null)
useTilt(el, { max: 10 })
</script>

<template>
  <div ref="el" class="tilt">
    <div class="tilt__border" aria-hidden="true"></div>
    <div class="tilt__inner">
      <slot />
    </div>
  </div>
</template>

<style scoped>
@property --angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

.tilt {
  position: relative;
  height: 100%;
  border-radius: var(--radius);
  transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform 0.15s ease-out;
}

.tilt__border {
  position: absolute;
  inset: -1px;
  border-radius: calc(var(--radius) + 1px);
  background: conic-gradient(from var(--angle), var(--violet), var(--cyan), var(--pink), var(--violet));
  opacity: 0;
  transition: opacity 0.3s;
  animation: spin-border 4s linear infinite;
}

.tilt:hover .tilt__border,
.tilt:focus-within .tilt__border {
  opacity: 1;
}

.tilt__inner {
  position: relative;
  height: 100%;
  border-radius: var(--radius);
  background: #0d1328;
  border: 1px solid var(--glass-border);
  overflow: hidden;
}

@keyframes spin-border {
  to {
    --angle: 360deg;
  }
}
</style>
```

- [ ] **Step 5: Escribir `src/components/ui/AppButton.vue`**

```vue
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion, hasFinePointer } from '@/composables/useReducedMotion'

const props = defineProps({
  href: { type: String, default: '' },
  variant: { type: String, default: 'primary' },
  magnetic: { type: Boolean, default: false },
  external: { type: Boolean, default: false },
  type: { type: String, default: 'button' },
  disabled: { type: Boolean, default: false },
})

const el = ref(null)

const move = (e) => {
  const r = el.value.getBoundingClientRect()
  const x = (e.clientX - r.left - r.width / 2) * 0.25
  const y = (e.clientY - r.top - r.height / 2) * 0.35
  el.value.style.transform = `translate(${x}px, ${y}px)`
}

const leave = () => {
  el.value.style.transform = ''
}

onMounted(() => {
  if (!props.magnetic || prefersReducedMotion() || !hasFinePointer()) return
  el.value.addEventListener('pointermove', move)
  el.value.addEventListener('pointerleave', leave)
})

onBeforeUnmount(() => {
  el.value?.removeEventListener('pointermove', move)
  el.value?.removeEventListener('pointerleave', leave)
})
</script>

<template>
  <a
    v-if="href"
    ref="el"
    :href="href"
    :class="['btn', `btn--${variant}`]"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
  >
    <slot />
  </a>
  <button v-else ref="el" :type="type" :disabled="disabled" :class="['btn', `btn--${variant}`]">
    <slot />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.8rem 1.6rem;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.95rem;
  line-height: 1;
  cursor: pointer;
  border: 1px solid transparent;
  transition: transform 0.15s ease-out, box-shadow 0.3s, background-color 0.3s, border-color 0.3s;
}

.btn--primary {
  background: var(--grad);
  color: #fff;
}

.btn--primary:hover {
  box-shadow: 0 0 32px rgba(139, 92, 246, 0.65);
}

.btn--secondary {
  background: transparent;
  color: var(--text);
  border-color: rgba(255, 255, 255, 0.25);
}

.btn--secondary:hover {
  border-color: var(--cyan);
  background: rgba(34, 211, 238, 0.08);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  box-shadow: none;
}
</style>
```

- [ ] **Step 6: Escribir `src/components/ui/AuroraBackground.vue`**

```vue
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion } from '@/composables/useReducedMotion'

const canvas = ref(null)
let ctx
let raf = 0
let stars = []
let resizeObserver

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
  else raf = requestAnimationFrame(loop)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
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
```

- [ ] **Step 7: Vitrina temporal en `src/App.vue`**

```vue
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
```

- [ ] **Step 8: Verificar en el navegador**

Run: `npm run build` → Expected: `✓ built`.
Run (en segundo plano): `npm run dev` y abre `http://localhost:5173`.
Expected:
- Aurora violeta/cian/rosa moviéndose con estrellas titilando arriba.
- Título con "— 01 —", "Vitrina" y línea degradada.
- La TiltCard se inclina con el mouse y muestra borde degradado giratorio al pasar encima.
- El botón principal sigue al mouse (magnético) y brilla; el secundario muestra el ícono de GitHub.
- Consola del navegador sin errores. Detén el servidor.

- [ ] **Step 9: Commit**

```bash
git add src/components/ui src/App.vue
git commit -q -m "feat: componentes UI base (aurora, tarjetas, botones, títulos, íconos)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 5: Menú y sección de inicio

**Files:**
- Create: `src/components/sections/NavBar.vue`, `src/components/sections/Hero.vue`
- Modify: `src/App.vue` (reemplazo completo)

**Interfaces:**
- Consumes: `navegacion`, `perfil` (Task 2); `useActiveSection`, `useTypewriter`, `splitHighlight`, `useCursorGlow` (Task 3); `IconSvg`, `AppButton`, `AuroraBackground` (Task 4).
- Produces: sección con `id="inicio"`; `App.vue` con `<NavBar />`, `<main>` y comentarios marcadores donde las siguientes tareas insertan secciones.

- [ ] **Step 1: Escribir `src/components/sections/NavBar.vue`**

```vue
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { mdiMenu, mdiClose } from '@mdi/js'
import IconSvg from '@/components/ui/IconSvg.vue'
import { navegacion } from '@/data/navegacion'
import { useActiveSection } from '@/composables/useActiveSection'

const abierto = ref(false)
const scrolled = ref(false)
const activa = useActiveSection(navegacion.map((n) => n.id))

const onScroll = () => {
  scrolled.value = window.scrollY > 24
}
const onKey = (e) => {
  if (e.key === 'Escape') abierto.value = false
}
const cerrar = () => {
  abierto.value = false
}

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
          :aria-current="activa === item.id ? 'true' : undefined"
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
    transition: transform 0.35s ease;
    z-index: 1;
  }

  .nav__menu--open {
    transform: none;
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
```

- [ ] **Step 2: Escribir `src/components/sections/Hero.vue`**

```vue
<script setup>
import { ref } from 'vue'
import { mdiArrowRight } from '@mdi/js'
import AuroraBackground from '@/components/ui/AuroraBackground.vue'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import { perfil } from '@/data/perfil'
import { useTypewriter, splitHighlight } from '@/composables/useTypewriter'
import { useCursorGlow } from '@/composables/useCursorGlow'

const hero = ref(null)
useCursorGlow(hero)
const { lineas, terminado } = useTypewriter(perfil.frase, { speed: 45, startDelay: 500 })
</script>

<template>
  <section id="inicio" ref="hero" class="hero">
    <AuroraBackground />
    <div class="hero__glow" aria-hidden="true"></div>

    <div class="hero__inner container">
      <div class="hero__text">
        <p class="hero__hi">
          {{ perfil.saludo }} <span class="hero__wave" aria-hidden="true">👋</span>
        </p>

        <h1 class="hero__title">
          <span class="sr-only">{{ perfil.frase.join(' ') }}</span>
          <span class="hero__ghost" aria-hidden="true">
            <template v-for="(linea, i) in perfil.frase" :key="i">
              {{ linea }}<br v-if="i < perfil.frase.length - 1" />
            </template>
          </span>
          <span class="hero__typed" aria-hidden="true">
            <template v-for="(linea, i) in lineas" :key="i">
              <template v-for="(parte, j) in splitHighlight(linea, perfil.nombreDestacado, perfil.frase[i])" :key="j">
                <span v-if="parte.destacado" class="shimmer">{{ parte.texto }}</span>
                <template v-else>{{ parte.texto }}</template>
              </template>
              <br v-if="i < lineas.length - 1" />
            </template>
            <span :class="['hero__caret', { 'hero__caret--blink': terminado }]"></span>
          </span>
        </h1>

        <p class="hero__rol">{{ perfil.rol }}</p>

        <div class="hero__actions">
          <AppButton href="#proyectos" magnetic>
            Ver proyectos <IconSvg :path="mdiArrowRight" :size="18" />
          </AppButton>
          <AppButton href="#contacto" variant="secondary">Contacto</AppButton>
        </div>
      </div>

      <div class="hero__visual">
        <div class="hero__avatar">
          <span class="hero__ring" aria-hidden="true"></span>
          <img :src="perfil.foto" :alt="`Foto de ${perfil.nombreCompleto}`" />
        </div>
        <span
          v-for="(tec, i) in perfil.tecnologiasFlotantes"
          :key="tec"
          :class="['hero__chip', `hero__chip--${i + 1}`]"
          aria-hidden="true"
        >
          {{ tec }}
        </span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  align-items: center;
  padding: calc(var(--nav-h) + 2rem) 0 4rem;
  overflow: hidden;
}

.hero__glow {
  position: absolute;
  left: var(--gx, 50%);
  top: var(--gy, 40%);
  width: 520px;
  height: 520px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1), transparent 60%);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.4s;
}

.hero.glow-on .hero__glow {
  opacity: 1;
}

.hero__inner {
  position: relative;
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 3rem;
  align-items: center;
}

.hero__hi {
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #67e8f9;
}

.hero__wave {
  display: inline-block;
  transform-origin: 70% 70%;
  animation: wave 2.4s ease-in-out infinite;
}

@keyframes wave {
  0%, 60%, 100% { transform: rotate(0); }
  10%, 30% { transform: rotate(14deg); }
  20% { transform: rotate(-8deg); }
}

.hero__title {
  display: grid;
  margin: 1rem 0 1.25rem;
  font-size: clamp(2.4rem, 5.6vw, 4.2rem);
  font-weight: 700;
  line-height: 1.08;
}

.hero__ghost,
.hero__typed {
  grid-area: 1 / 1;
}

.hero__ghost {
  visibility: hidden;
}

.hero__caret {
  display: inline-block;
  width: 3px;
  height: 0.9em;
  margin-left: 4px;
  vertical-align: -0.08em;
  background: var(--cyan);
}

.hero__caret--blink {
  animation: caret 1s steps(1) infinite;
}

@keyframes caret {
  50% { opacity: 0; }
}

.hero__rol {
  color: var(--text-muted);
  font-size: 1.05rem;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 2.25rem;
}

.hero__visual {
  position: relative;
  height: 380px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero__avatar {
  position: relative;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  animation: bob 5s ease-in-out infinite;
}

.hero__ring {
  position: absolute;
  inset: -5px;
  border-radius: 50%;
  background: conic-gradient(var(--violet), var(--cyan), var(--pink), var(--violet));
  animation: spin 5s linear infinite;
  box-shadow: 0 0 60px rgba(139, 92, 246, 0.45);
}

.hero__avatar img {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 5px solid var(--bg);
  background: #0d1230;
}

.hero__chip {
  position: absolute;
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 500;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  animation: bob 4s ease-in-out infinite;
}

.hero__chip--1 { top: 8%; left: 6%; }
.hero__chip--2 { top: 18%; right: 2%; animation-delay: -1s; }
.hero__chip--3 { bottom: 14%; left: 0; animation-delay: -2s; }
.hero__chip--4 { bottom: 4%; right: 10%; animation-delay: -3s; }

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes bob {
  50% { transform: translateY(-10px); }
}

@media (max-width: 900px) {
  .hero__inner {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 1.5rem;
  }

  .hero__visual {
    order: -1;
    height: 260px;
  }

  .hero__avatar {
    width: 180px;
    height: 180px;
  }

  .hero__actions {
    justify-content: center;
  }
}
</style>
```

- [ ] **Step 3: Reemplazar `src/App.vue`**

```vue
<script setup>
import NavBar from '@/components/sections/NavBar.vue'
import Hero from '@/components/sections/Hero.vue'
</script>

<template>
  <NavBar />
  <main>
    <Hero />
    <!-- secciones -->
  </main>
  <!-- footer -->
</template>
```

- [ ] **Step 4: Verificar en el navegador**

Run: `npm run build` → Expected: `✓ built`.
Run (en segundo plano): `npm run dev`, abre `http://localhost:5173`.
Expected en escritorio (~1440 px):
- Menú con logo "SB." y los 7 enlaces; "Inicio" subrayado.
- Saludo "¡HOLA A TODOS! 👋" con la mano agitándose.
- La frase se escribe una sola vez; "Simón" con brillo de colores; el cursor parpadea al final; "Ingeniero en Informática · Desarrollador en Asicom SA" y los botones **no se mueven** mientras se escribe.
- Foto de perfil con anillo giratorio, flotando, y las 4 etiquetas alrededor.
- Brillo suave que sigue al mouse; botón "Ver proyectos" magnético.
Expected en 375 px: botón hamburguesa abre panel lateral con los 7 enlaces; foto arriba del texto; texto centrado.
Detén el servidor.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/NavBar.vue src/components/sections/Hero.vue src/App.vue
git commit -q -m "feat: menú fijo y sección de inicio con aurora y frase animada

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 6: Secciones "Sobre mí" y "Conocimientos"

**Files:**
- Create: `src/components/sections/SobreMi.vue`, `src/components/sections/Conocimientos.vue`
- Modify: `src/App.vue`

**Interfaces:**
- Consumes: `perfil`, `redes`, `conocimientos` (Task 2); `useReveal` (Task 3); `SectionTitle`, `GlassCard`, `IconSvg` (Task 4).
- Produces: secciones con `id="sobre-mi"` y `id="conocimientos"`.

- [ ] **Step 1: Escribir `src/components/sections/SobreMi.vue`**

```vue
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

.sobre__red:hover {
  transform: translateY(-3px);
  background: var(--grad);
  border-color: transparent;
  box-shadow: 0 8px 24px rgba(139, 92, 246, 0.45);
}

.sobre__texto {
  font-size: 1.12rem;
  line-height: 1.85;
  color: var(--text-muted);
  text-align: justify;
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
```

- [ ] **Step 2: Escribir `src/components/sections/Conocimientos.vue`**

```vue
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
            <img :src="tec.logo" :alt="`Logo de ${tec.nombre}`" loading="lazy" />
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

.tec img {
  width: 56px;
  height: 56px;
  object-fit: contain;
  transition: transform 0.3s;
}

.tec:hover {
  transform: translateY(-6px);
  border-color: rgba(34, 211, 238, 0.5);
  box-shadow: 0 14px 34px rgba(34, 211, 238, 0.15);
}

.tec:hover img {
  transform: scale(1.12);
}
</style>
```

- [ ] **Step 3: Actualizar `src/App.vue`**

```vue
<script setup>
import NavBar from '@/components/sections/NavBar.vue'
import Hero from '@/components/sections/Hero.vue'
import SobreMi from '@/components/sections/SobreMi.vue'
import Conocimientos from '@/components/sections/Conocimientos.vue'
</script>

<template>
  <NavBar />
  <main>
    <Hero />
    <SobreMi />
    <Conocimientos />
    <!-- secciones -->
  </main>
  <!-- footer -->
</template>
```

- [ ] **Step 4: Verificar en el navegador**

Run: `npm run build` → Expected: `✓ built`.
Run (en segundo plano): `npm run dev`, abre `http://localhost:5173` y baja.
Expected:
- "Sobre mí": tarjeta de vidrio con foto (anillo degradado), "Simon Iván Bustamante Venegas", el correo (enlace mailto) y 3 botones redondos (LinkedIn, GitHub, teléfono) que abren en pestaña nueva; a la derecha el párrafo completo. Todo aparece deslizándose al llegar.
- "Conocimientos": las 9 tecnologías (HTML, Javacript, Flask, MongoDB, Github, Vue, Vuetify, React JS, Bulma Css) aparecen en cascada y se elevan al pasar el mouse.
- En el menú se marca la sección visible.
- 375 px: Sobre mí en una columna.
Detén el servidor.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/SobreMi.vue src/components/sections/Conocimientos.vue src/App.vue
git commit -q -m "feat: secciones Sobre mí y Conocimientos

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 7: Sección "Mi historia" (línea de tiempo)

**Files:**
- Create: `src/components/sections/Historia.vue`
- Modify: `src/App.vue`

**Interfaces:**
- Consumes: `historia` (Task 2); `useReveal`, `prefersReducedMotion` (Task 3); `SectionTitle`, `TiltCard`, `AppButton`, `IconSvg` (Task 4).
- Produces: sección con `id="historia"`.

- [ ] **Step 1: Escribir `src/components/sections/Historia.vue`**

```vue
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import TiltCard from '@/components/ui/TiltCard.vue'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import { historia } from '@/data/historia'
import { useReveal } from '@/composables/useReveal'
import { prefersReducedMotion } from '@/composables/useReducedMotion'

const root = ref(null)
const timeline = ref(null)
const progreso = ref(0)
useReveal(root, { stagger: 120 })

function actualizar() {
  const el = timeline.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const p = (window.innerHeight * 0.6 - r.top) / r.height
  progreso.value = Math.min(1, Math.max(0, p))
}

onMounted(() => {
  if (prefersReducedMotion()) {
    progreso.value = 1
    return
  }
  actualizar()
  window.addEventListener('scroll', actualizar, { passive: true })
  window.addEventListener('resize', actualizar)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', actualizar)
  window.removeEventListener('resize', actualizar)
})
</script>

<template>
  <section id="historia" ref="root" class="section">
    <div class="container">
      <SectionTitle numero="03" titulo="Mi historia" />

      <div ref="timeline" class="timeline" :style="{ '--progreso': progreso }">
        <span class="timeline__track" aria-hidden="true"><span class="timeline__fill"></span></span>

        <ol class="timeline__list">
          <li
            v-for="(hito, i) in historia"
            :key="hito.id"
            :class="['timeline__item', i % 2 ? 'timeline__item--right' : 'timeline__item--left']"
            data-reveal
          >
            <span class="timeline__dot" aria-hidden="true"></span>
            <TiltCard>
              <article class="hito">
                <img class="hito__img" :src="hito.imagen" alt="" loading="lazy" />
                <div class="hito__body">
                  <div class="hito__head">
                    <div>
                      <span class="hito__fecha">{{ hito.fecha }}</span>
                      <h3 class="hito__titulo">{{ hito.titulo }}</h3>
                      <p class="hito__sub">{{ hito.sub }}</p>
                    </div>
                    <img v-if="hito.logo" class="hito__logo" :src="hito.logo" :alt="`Logo ${hito.logoAlt}`" loading="lazy" />
                  </div>
                  <p class="hito__desc">{{ hito.descripcion }}</p>
                  <AppButton v-if="hito.enlace" :href="hito.enlace.url" variant="secondary" external class="hito__link">
                    <IconSvg :path="hito.enlace.icono" :size="18" /> {{ hito.enlace.texto }}
                  </AppButton>
                </div>
              </article>
            </TiltCard>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.timeline {
  position: relative;
}

.timeline__track {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 3px;
  transform: translateX(-50%);
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.08);
}

.timeline__fill {
  position: absolute;
  inset: 0;
  border-radius: 3px;
  background: linear-gradient(var(--violet), var(--cyan));
  transform: scaleY(var(--progreso, 0));
  transform-origin: top;
  box-shadow: 0 0 14px rgba(34, 211, 238, 0.5);
}

.timeline__list {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

.timeline__item {
  position: relative;
  width: 50%;
}

.timeline__item--left {
  padding-right: 3rem;
}

.timeline__item--right {
  margin-left: 50%;
  padding-left: 3rem;
}

.timeline__dot {
  position: absolute;
  top: 2rem;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--bg);
  border: 3px solid rgba(255, 255, 255, 0.25);
  transition: background 0.4s 0.3s, border-color 0.4s 0.3s, box-shadow 0.4s 0.3s;
}

.timeline__item--left .timeline__dot {
  right: -9px;
}

.timeline__item--right .timeline__dot {
  left: -9px;
}

.timeline__item.is-visible .timeline__dot {
  background: var(--cyan);
  border-color: rgba(34, 211, 238, 0.35);
  box-shadow: 0 0 0 5px rgba(34, 211, 238, 0.15), 0 0 18px var(--cyan);
}

.hito__img {
  width: 100%;
  height: 150px;
  object-fit: cover;
}

.hito__body {
  padding: 1.4rem 1.5rem 1.6rem;
}

.hito__head {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: flex-start;
}

.hito__fecha {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--cyan);
  text-transform: uppercase;
}

.hito__titulo {
  font-size: 1.2rem;
  margin-top: 0.35rem;
}

.hito__sub {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-top: 0.2rem;
}

.hito__logo {
  width: 48px;
  height: 48px;
  object-fit: contain;
  border-radius: 10px;
  background: #fff;
  padding: 4px;
  flex: none;
}

.hito__desc {
  margin-top: 1rem;
  font-size: 0.95rem;
  color: var(--text-muted);
  text-align: justify;
}

.hito__link {
  margin-top: 1.25rem;
}

@media (max-width: 900px) {
  .timeline__track {
    left: 9px;
    transform: none;
  }

  .timeline__item,
  .timeline__item--left,
  .timeline__item--right {
    width: 100%;
    margin-left: 0;
    padding-left: 2.5rem;
    padding-right: 0;
  }

  .timeline__item--left .timeline__dot,
  .timeline__item--right .timeline__dot {
    left: 1px;
    right: auto;
  }
}
</style>
```

- [ ] **Step 2: Actualizar `src/App.vue`**

```vue
<script setup>
import NavBar from '@/components/sections/NavBar.vue'
import Hero from '@/components/sections/Hero.vue'
import SobreMi from '@/components/sections/SobreMi.vue'
import Conocimientos from '@/components/sections/Conocimientos.vue'
import Historia from '@/components/sections/Historia.vue'
</script>

<template>
  <NavBar />
  <main>
    <Hero />
    <SobreMi />
    <Conocimientos />
    <Historia />
    <!-- secciones -->
  </main>
  <!-- footer -->
</template>
```

- [ ] **Step 3: Verificar en el navegador**

Run: `npm run build` → Expected: `✓ built`.
Run (en segundo plano): `npm run dev`, abre `http://localhost:5173#historia`.
Expected:
- Línea vertical central que se rellena con degradado a medida que bajas.
- 6 tarjetas alternadas izquierda/derecha, en orden: Ingenieria en Informatica (Mar 2018), Practica Laboral (Ene 2020 - Feb 2020), Analítica CX (Jun 2021 - Nov 2021), Egreso en Ingeniería en Informática (Dic 2021), Desarrollador Jr (Abr 2022 - Presente), Architecting with Google Compute Engine (May 2022).
- Cada punto de la línea se enciende cuando aparece su tarjeta.
- Analítica CX muestra "Publicación en Linkedin" y el curso muestra "Visualizar certificado"; ambos abren en pestaña nueva.
- Tarjetas se inclinan con el mouse y muestran borde degradado giratorio.
- 375 px: línea a la izquierda y tarjetas a ancho completo.
Detén el servidor.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/Historia.vue src/App.vue
git commit -q -m "feat: sección Mi historia con línea de tiempo animada

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 8: Secciones "Proyectos" e "Intereses"

**Files:**
- Create: `src/components/sections/Proyectos.vue`, `src/components/sections/Intereses.vue`
- Modify: `src/App.vue`

**Interfaces:**
- Consumes: `proyectos`, `proyectosIntro`, `avisoConfidencial`, `intereses` (Task 2); `useReveal` (Task 3); `SectionTitle`, `TiltCard`, `GlassCard`, `AppButton`, `IconSvg` (Task 4).
- Produces: secciones con `id="proyectos"` y `id="intereses"`.

- [ ] **Step 1: Escribir `src/components/sections/Proyectos.vue`**

```vue
<script setup>
import { ref } from 'vue'
import { mdiGithub, mdiOpenInNew, mdiLock } from '@mdi/js'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import TiltCard from '@/components/ui/TiltCard.vue'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import { proyectos, proyectosIntro, avisoConfidencial } from '@/data/proyectos'
import { useReveal } from '@/composables/useReveal'

const root = ref(null)
useReveal(root, { stagger: 110 })
</script>

<template>
  <section id="proyectos" ref="root" class="section section--alt">
    <div class="container">
      <SectionTitle numero="04" titulo="Proyectos" />
      <p class="intro" data-reveal>{{ proyectosIntro }}</p>

      <ul class="proyectos">
        <li v-for="p in proyectos" :key="p.id" data-reveal>
          <TiltCard>
            <article class="proyecto">
              <div class="proyecto__media">
                <img :src="p.imagen" :alt="`Captura de ${p.titulo}`" loading="lazy" />
                <ul class="proyecto__tecs">
                  <li v-for="t in p.tecnologias" :key="t.nombre" :title="t.nombre">
                    <img :src="t.logo" :alt="t.nombre" loading="lazy" />
                  </li>
                </ul>
              </div>
              <div class="proyecto__body">
                <h3 class="proyecto__titulo">{{ p.titulo }}</h3>
                <p class="proyecto__desc">{{ p.descripcion }}</p>
                <p v-if="p.accion.tipo === 'confidencial'" class="proyecto__aviso">
                  <IconSvg :path="mdiLock" :size="16" /> {{ avisoConfidencial }}
                </p>
                <AppButton v-else-if="p.accion.tipo === 'repositorio'" :href="p.accion.url" variant="secondary" external>
                  <IconSvg :path="mdiGithub" :size="18" /> Repositorio
                </AppButton>
                <AppButton v-else :href="p.accion.url" external>
                  Visitar sitio <IconSvg :path="mdiOpenInNew" :size="16" />
                </AppButton>
              </div>
            </article>
          </TiltCard>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.intro {
  max-width: 640px;
  margin: -1.5rem auto 3rem;
  text-align: center;
  color: var(--text-muted);
}

.proyectos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
}

.proyecto {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.proyecto__media {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
}

.proyecto__media > img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.proyecto:hover .proyecto__media > img {
  transform: scale(1.06);
}

.proyecto__media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 45%, rgba(13, 19, 40, 0.95));
}

.proyecto__tecs {
  position: absolute;
  left: 1rem;
  bottom: 0.9rem;
  z-index: 1;
  display: flex;
  gap: 0.5rem;
}

.proyecto__tecs li {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.92);
}

.proyecto__tecs img {
  width: 26px;
  height: 26px;
  object-fit: contain;
}

.proyecto__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  flex: 1;
  padding: 1.25rem 1.5rem 1.6rem;
}

.proyecto__titulo {
  font-size: 1.25rem;
}

.proyecto__desc {
  flex: 1;
  font-size: 0.95rem;
  color: var(--text-muted);
  text-align: justify;
}

.proyecto__aviso {
  display: flex;
  gap: 0.5rem;
  align-items: flex-start;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text);
  padding: 0.7rem 0.9rem;
  border-radius: 12px;
  background: rgba(139, 92, 246, 0.12);
  border: 1px solid rgba(139, 92, 246, 0.35);
}

@media (max-width: 400px) {
  .proyectos {
    grid-template-columns: 1fr;
  }
}
</style>
```

- [ ] **Step 2: Escribir `src/components/sections/Intereses.vue`**

```vue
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
  grid-template-columns: repeat(3, 1fr);
  gap: 1.75rem;
}

.interes {
  height: 100%;
  padding: 2.25rem 1.75rem;
  text-align: center;
  transition: transform 0.3s, border-color 0.3s;
}

.interes:hover {
  transform: translateY(-6px);
  border-color: rgba(139, 92, 246, 0.5);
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

.interes:hover .interes__icono {
  transform: rotate(-8deg) scale(1.1);
}

.interes__titulo {
  margin: 1.25rem 0 0.75rem;
  font-size: 1.3rem;
}

.interes__desc {
  color: var(--text-muted);
  font-size: 0.95rem;
}

@media (max-width: 900px) {
  .intereses {
    grid-template-columns: 1fr;
  }
}
</style>
```

- [ ] **Step 3: Actualizar `src/App.vue`**

```vue
<script setup>
import NavBar from '@/components/sections/NavBar.vue'
import Hero from '@/components/sections/Hero.vue'
import SobreMi from '@/components/sections/SobreMi.vue'
import Conocimientos from '@/components/sections/Conocimientos.vue'
import Historia from '@/components/sections/Historia.vue'
import Proyectos from '@/components/sections/Proyectos.vue'
import Intereses from '@/components/sections/Intereses.vue'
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
    <!-- secciones -->
  </main>
  <!-- footer -->
</template>
```

- [ ] **Step 4: Verificar en el navegador**

Run: `npm run build` → Expected: `✓ built`.
Run (en segundo plano): `npm run dev`, abre `http://localhost:5173#proyectos`.
Expected:
- Intro "Aqui se veran algunos de los proyectos…" y 5 tarjetas 3D: Analítica CX (aviso de confidencialidad con candado, sin botón), Aplicación de 'Rick and Morty' (Visitar sitio), Juego basico con JS (Visitar sitio), Web del clima (Repositorio), Aplicación de Pokemon (Visitar sitio). Logos de tecnologías sobre cada imagen. Los botones abren en pestaña nueva.
- Intereses: Viajar, Podcast, Videojuegos con ícono degradado que gira un poco al pasar el mouse.
- 375 px: una columna.
Detén el servidor.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/Proyectos.vue src/components/sections/Intereses.vue src/App.vue
git commit -q -m "feat: secciones Proyectos e Intereses

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 9: Sección "Contacto" con validación

**Files:**
- Create: `src/utils/validarContacto.js`, `src/components/sections/Contacto.vue`
- Modify: `src/App.vue`
- Test: `tests/validarContacto.test.js`

**Interfaces:**
- Consumes: `contacto` (Task 2); `useReveal` (Task 3); `SectionTitle`, `GlassCard`, `AppButton`, `IconSvg` (Task 4).
- Produces: `validarContacto({ from_email, from_name, subject, message }): Partial<Record<'from_email'|'from_name'|'subject'|'message', string>>` (objeto vacío = válido); sección con `id="contacto"`.

- [ ] **Step 1: Escribir la prueba que falla `tests/validarContacto.test.js`**

```js
import { describe, it, expect } from 'vitest'
import { validarContacto } from '@/utils/validarContacto'

const valido = {
  from_email: 'persona@correo.cl',
  from_name: 'Persona',
  subject: 'Entrevista de trabajo',
  message: 'Hola Simón',
}

describe('validarContacto', () => {
  it('sin errores cuando todo está bien', () => {
    expect(validarContacto(valido)).toEqual({})
  })

  it('exige todos los campos (solo espacios cuenta como vacío)', () => {
    expect(validarContacto({ from_email: ' ', from_name: '', subject: '  ', message: '' })).toEqual({
      from_email: 'Ingresa tu correo',
      from_name: 'Ingresa tu nombre',
      subject: 'Ingresa un tema',
      message: 'Escribe un mensaje',
    })
  })

  it('rechaza correos con formato inválido', () => {
    expect(validarContacto({ ...valido, from_email: 'persona@correo' })).toEqual({
      from_email: 'El correo no es válido',
    })
    expect(validarContacto({ ...valido, from_email: 'persona correo.cl' })).toEqual({
      from_email: 'El correo no es válido',
    })
  })

  it('acepta correos con espacios alrededor', () => {
    expect(validarContacto({ ...valido, from_email: '  persona@correo.cl ' })).toEqual({})
  })
})
```

- [ ] **Step 2: Ejecutar y ver que falla**

Run: `npm test`
Expected: FAIL — `Failed to resolve import "@/utils/validarContacto"`.

- [ ] **Step 3: Escribir `src/utils/validarContacto.js`**

```js
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validarContacto({ from_email = '', from_name = '', subject = '', message = '' }) {
  const errores = {}
  const correo = from_email.trim()
  if (!correo) errores.from_email = 'Ingresa tu correo'
  else if (!EMAIL_RE.test(correo)) errores.from_email = 'El correo no es válido'
  if (!from_name.trim()) errores.from_name = 'Ingresa tu nombre'
  if (!subject.trim()) errores.subject = 'Ingresa un tema'
  if (!message.trim()) errores.message = 'Escribe un mensaje'
  return errores
}
```

- [ ] **Step 4: Ejecutar las pruebas**

Run: `npm test`
Expected: PASS — 22 pruebas en total.

- [ ] **Step 5: Escribir `src/components/sections/Contacto.vue`**

```vue
<script setup>
import { reactive, ref } from 'vue'
import emailjs from '@emailjs/browser'
import { mdiSend, mdiMapMarker, mdiCheckCircle, mdiAlertCircle } from '@mdi/js'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import GlassCard from '@/components/ui/GlassCard.vue'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import { contacto } from '@/data/contacto'
import { validarContacto } from '@/utils/validarContacto'
import { useReveal } from '@/composables/useReveal'

const root = ref(null)
useReveal(root, { stagger: 120 })

const campos = reactive({ from_email: '', from_name: '', subject: '', message: '' })
const errores = ref({})
const estado = ref('idle') // idle | enviando | ok | error

const lista = [
  { id: 'from_email', tipo: 'email', autocomplete: 'email' },
  { id: 'from_name', tipo: 'text', autocomplete: 'name' },
  { id: 'subject', tipo: 'text', autocomplete: 'off' },
]

async function enviar() {
  errores.value = validarContacto(campos)
  if (Object.keys(errores.value).length) return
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
  <section id="contacto" ref="root" class="section section--alt">
    <div class="container">
      <SectionTitle numero="06" titulo="Contacto" />

      <div class="contacto">
        <GlassCard as="form" class="form" novalidate data-reveal @submit.prevent="enviar">
          <div v-for="c in lista" :key="c.id" class="campo">
            <label :for="c.id">{{ contacto.etiquetas[c.id] }}</label>
            <input
              :id="c.id"
              v-model="campos[c.id]"
              :type="c.tipo"
              :autocomplete="c.autocomplete"
              :aria-invalid="!!errores[c.id]"
              :aria-describedby="errores[c.id] ? `${c.id}-error` : undefined"
            />
            <span v-if="errores[c.id]" :id="`${c.id}-error`" class="campo__error">{{ errores[c.id] }}</span>
          </div>

          <div class="campo">
            <label for="message">{{ contacto.etiquetas.message }}</label>
            <textarea
              id="message"
              v-model="campos.message"
              rows="5"
              :aria-invalid="!!errores.message"
              :aria-describedby="errores.message ? 'message-error' : undefined"
            ></textarea>
            <span v-if="errores.message" id="message-error" class="campo__error">{{ errores.message }}</span>
          </div>

          <div class="form__pie">
            <p v-if="estado === 'ok'" class="form__estado form__estado--ok" role="status">
              <IconSvg :path="mdiCheckCircle" :size="18" /> {{ contacto.mensajes.ok }}
            </p>
            <p v-else-if="estado === 'error'" class="form__estado form__estado--error" role="alert">
              <IconSvg :path="mdiAlertCircle" :size="18" /> {{ contacto.mensajes.error }}
            </p>
            <AppButton type="submit" :disabled="estado === 'enviando'">
              {{ estado === 'enviando' ? 'Enviando…' : 'Enviar' }}
              <IconSvg v-if="estado !== 'enviando'" :path="mdiSend" :size="18" />
            </AppButton>
          </div>
        </GlassCard>

        <GlassCard class="mapa" data-reveal>
          <iframe
            :src="contacto.mapaUrl"
            :title="`Mapa de ${contacto.ubicacion}`"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          ></iframe>
          <p class="mapa__pie"><IconSvg :path="mdiMapMarker" :size="18" /> {{ contacto.ubicacion }}</p>
        </GlassCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contacto {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 2rem;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  padding: 2rem;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.campo label {
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-muted);
}

.campo input,
.campo textarea {
  width: 100%;
  padding: 0.8rem 1rem;
  border-radius: 12px;
  border: 1px solid var(--glass-border);
  background: rgba(7, 10, 24, 0.6);
  transition: border-color 0.2s, box-shadow 0.2s;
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
  font-size: 0.82rem;
  color: #fca5a5;
}

.form__pie {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 0.5rem;
}

.form__estado {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.9rem;
  margin-right: auto;
}

.form__estado--ok {
  color: #6ee7b7;
}

.form__estado--error {
  color: #fca5a5;
}

.mapa {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 420px;
}

.mapa iframe {
  flex: 1;
  width: 100%;
  border: 0;
  filter: invert(0.92) hue-rotate(180deg) brightness(0.95) contrast(0.9);
}

.mapa__pie {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 1rem 1.25rem;
  color: var(--text-muted);
  font-size: 0.9rem;
}

@media (max-width: 900px) {
  .contacto {
    grid-template-columns: 1fr;
  }

  .form {
    padding: 1.5rem;
  }
}
</style>
```

- [ ] **Step 6: Actualizar `src/App.vue`**

```vue
<script setup>
import NavBar from '@/components/sections/NavBar.vue'
import Hero from '@/components/sections/Hero.vue'
import SobreMi from '@/components/sections/SobreMi.vue'
import Conocimientos from '@/components/sections/Conocimientos.vue'
import Historia from '@/components/sections/Historia.vue'
import Proyectos from '@/components/sections/Proyectos.vue'
import Intereses from '@/components/sections/Intereses.vue'
import Contacto from '@/components/sections/Contacto.vue'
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
  <!-- footer -->
</template>
```

- [ ] **Step 7: Verificar en el navegador (sin enviar correo real)**

Run: `npm run build` → Expected: `✓ built`.
Run (en segundo plano): `npm run dev`, abre `http://localhost:5173#contacto`.
Expected:
- Formulario con "Ingrese su correo", "Ingrese su nombre", "Ingrese un tema", "Mensaje", siempre habilitado.
- Pulsar "Enviar" con campos vacíos muestra los 4 errores en rojo bajo cada campo y **no** llama a EmailJS (pestaña Red sin peticiones a `api.emailjs.com`).
- Correo "persona@correo" muestra "El correo no es válido".
- **No** completar un envío válido: eso mandaría un correo real.
- Mapa de Buin en tonos oscuros con el pie "Buin, Región Metropolitana".
- 375 px: formulario y mapa en una columna.
Detén el servidor.

- [ ] **Step 8: Commit**

```bash
git add src/utils tests/validarContacto.test.js src/components/sections/Contacto.vue src/App.vue
git commit -q -m "feat: sección Contacto con validación y estados de envío

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 10: Footer, README y verificación final

**Files:**
- Create: `src/components/sections/SiteFooter.vue`
- Modify: `src/App.vue`, `README.md`

**Interfaces:**
- Consumes: `footer`, `navegacion`, `redes` (Task 2); `IconSvg` (Task 4).

- [ ] **Step 1: Escribir `src/components/sections/SiteFooter.vue`**

```vue
<script setup>
import { footer } from '@/data/footer'
import { navegacion } from '@/data/navegacion'
import { redes } from '@/data/perfil'
import IconSvg from '@/components/ui/IconSvg.vue'
</script>

<template>
  <footer class="footer">
    <div class="footer__glow" aria-hidden="true"></div>
    <div class="container footer__grid">
      <div>
        <h2 class="footer__titulo">Situación actual</h2>
        <p class="footer__texto">{{ footer.situacionActual }}</p>
      </div>

      <div>
        <h2 class="footer__titulo">Tecnologias usadas</h2>
        <ul class="footer__chips">
          <li v-for="tec in footer.tecnologiasUsadas" :key="tec">{{ tec }}</li>
        </ul>
      </div>

      <nav aria-label="Secciones">
        <h2 class="footer__titulo">Web Portafolio</h2>
        <ul class="footer__lista">
          <li v-for="item in navegacion" :key="item.id">
            <a :href="`#${item.id}`">{{ item.titulo }}</a>
          </li>
        </ul>
      </nav>

      <div>
        <h2 class="footer__titulo">Contactos</h2>
        <ul class="footer__lista">
          <li v-for="red in redes" :key="red.nombre">
            <a :href="red.url" target="_blank" rel="noopener noreferrer">
              <IconSvg :path="red.icono" :size="18" /> {{ red.nombre }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="container footer__sub">
      <p>{{ footer.copyright }} <strong>{{ footer.autor }}</strong></p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  overflow: hidden;
  padding: 4.5rem 0 2rem;
  background: #05070f;
  border-top: 1px solid var(--glass-border);
}

.footer__glow {
  position: absolute;
  left: 50%;
  top: -160px;
  width: 640px;
  height: 260px;
  transform: translateX(-50%);
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(139, 92, 246, 0.35), transparent);
  filter: blur(30px);
  pointer-events: none;
}

.footer__grid {
  position: relative;
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 1fr;
  gap: 2.5rem;
}

.footer__titulo {
  font-size: 1.05rem;
  margin-bottom: 1rem;
}

.footer__texto {
  font-size: 0.9rem;
  color: var(--text-muted);
  text-align: justify;
}

.footer__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.footer__chips li {
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  font-size: 0.85rem;
  color: var(--cyan);
  background: rgba(34, 211, 238, 0.1);
  border: 1px solid rgba(34, 211, 238, 0.3);
}

.footer__lista {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.footer__lista a {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--text-muted);
  font-size: 0.92rem;
  transition: color 0.2s, transform 0.2s;
}

.footer__lista a:hover {
  color: var(--text);
  transform: translateX(3px);
}

.footer__sub {
  position: relative;
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--glass-border);
  text-align: center;
  font-size: 0.88rem;
  color: var(--text-muted);
}

.footer__sub strong {
  color: var(--text);
}

@media (max-width: 900px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .footer__grid {
    grid-template-columns: 1fr;
  }
}
</style>
```

- [ ] **Step 2: `src/App.vue` final**

```vue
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
```

- [ ] **Step 3: Reemplazar `README.md`**

````markdown
# web-presentacion-laboral

Portafolio personal de Simón Bustamante, hecho con Vue 3 + Vite.

## Comandos

```
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # compilar para producción en dist/
npm run preview  # ver la versión compilada
npm test         # pruebas (Vitest)
```

## Editar el contenido

Todos los textos, enlaces e imágenes están en `src/data/`:

| Archivo | Contenido |
|---|---|
| `perfil.js` | Nombre, correo, frase del inicio, presentación y redes |
| `conocimientos.js` | Tecnologías de la sección Conocimientos |
| `historia.js` | Hitos de "Mi historia" |
| `proyectos.js` | Proyectos |
| `intereses.js` | Intereses |
| `contacto.js` | EmailJS, mapa y textos del formulario |
| `footer.js` | Situación actual y copyright |

## Publicación

Es una sola página: el hosting debe servir `index.html` para cualquier ruta
(así los enlaces antiguos como `/proyectos` o `/contacto` llegan a la página principal).
````

- [ ] **Step 4: Pruebas y build**

Run: `npm test`
Expected: PASS — 22 pruebas.

Run: `npm run build`
Expected: `✓ built`, sin advertencias de imports faltantes.

- [ ] **Step 5: Revisión completa en escritorio**

Run (en segundo plano): `npm run preview` y abre la URL que indique (por defecto `http://localhost:4173`).
Recorre la página de arriba abajo a ~1440 px y comprueba:
- [ ] Cada enlace del menú baja a su sección y queda marcado mientras está visible.
- [ ] Inicio: aurora, estrellas, frase escrita una vez sin saltos, foto con anillo y 4 etiquetas, luz de cursor, botón magnético.
- [ ] Sobre mí, Conocimientos (9), Mi historia (6 hitos, línea que se dibuja), Proyectos (5), Intereses (3), Contacto (formulario + mapa) y Footer (4 columnas + copyright "Todos los derechos reservados ©2022 Simon Ivan Bustamante Venegas").
- [ ] Todos los enlaces externos funcionan: LinkedIn, GitHub, WhatsApp, publicación LinkedIn de Analítica CX, certificado Coursera, 3 sitios de proyectos y el repositorio de Web del clima.
- [ ] Consola sin errores ni imágenes rotas (pestaña Red sin 404).

- [ ] **Step 6: Revisión en celular y con movimiento reducido**

- Emula 375 × 812: menú lateral abre/cierra (también con Escape y tocando fuera), todo en una columna, sin scroll horizontal (`document.documentElement.scrollWidth === 375`).
- Emula `prefers-reduced-motion: reduce` (DevTools → Rendering) y recarga: la frase aparece completa de inmediato, nada se anima, todo el contenido es visible.
Detén el servidor.

- [ ] **Step 7: Comparar contenido con la versión anterior**

Run: `git show master:src/components/timeLines.vue | grep -c "titulo:"` → Expected: `6` (coincide con los 6 hitos).
Run: `git show master:src/components/proyectos.vue | grep -c "titulo:"` → Expected: `5`.
Run: `git show master:src/components/habilidades.vue | grep -c "alt:"` → Expected: `9`.

- [ ] **Step 8: Commit**

```bash
git add src/components/sections/SiteFooter.vue src/App.vue README.md
git commit -q -m "feat: footer, README actualizado y cierre del rediseño Aurora

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```
