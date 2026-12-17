# Rediseño "Aurora" de la web de presentación laboral

Fecha: 2026-12-17
Rama de trabajo: `rediseno-aurora`

## Objetivo

Renovar por completo el diseño de la web para que se sienta actual, viva y atractiva, **conservando todo el contenido visible hoy** (textos, datos, enlaces e imágenes, sin cambios de redacción). El contenido se actualizará en otro momento, por eso queda separado en archivos de datos fáciles de editar.

## Decisiones tomadas

| Tema | Decisión |
|---|---|
| Contenido | Se mantiene tal cual; solo cambia el diseño |
| Estructura | Una sola página con scroll y navegación por anclas |
| Estilo | "Aurora": oscuro, con degradados violeta/cian/rosa en movimiento |
| Frase del inicio | Se escribe una sola vez (efecto máquina de escribir, sin borrar) |
| Tecnología | Vue 3 + Vite, CSS propio, sin Vuetify ni Tailwind |

## 1. Estructura de la página

Menú superior fijo y semitransparente (desenfoque de fondo). Cada enlace hace scroll suave a su sección y se marca la sección activa. En celular (< 768 px) el menú pasa a un panel lateral.

Orden de secciones (id del ancla entre paréntesis):

1. **Inicio** (`#inicio`)
   - Saludo "¡Hola a todos! 👋" (la mano se agita).
   - Frase de dos líneas que se escribe una sola vez al cargar: "Soy Simón," / "diseño y desarrollo software." El espacio de las dos líneas está reservado para que nada salte. "Simón" lleva el texto con brillo degradado animado.
   - Línea secundaria: "Ingeniero en Informática · Desarrollador en Asicom SA".
   - Botones: "Ver proyectos" (principal, efecto magnético) y "Contacto" (secundario).
   - Foto de perfil (`imgPerfil.png`) con anillo degradado giratorio, flotando suave, con etiquetas de tecnologías (Vue, React JS, Flask, MongoDB) flotando alrededor.
   - Fondo: aurora animada + estrellas titilantes (canvas) + luz que sigue al cursor (solo escritorio).
2. **Sobre mí** (`#sobre-mi`): nombre completo "Simon Iván Bustamante Venegas", correo `simonbustamante21@gmail.com`, párrafo de presentación actual, botones a LinkedIn, GitHub y teléfono (WhatsApp) con los mismos enlaces de hoy.
3. **Conocimientos** (`#conocimientos`): las 9 tecnologías actuales (HTML, Javascript, Flask, MongoDB, Github, Vue, Vuetify, React JS, Bulma Css) en tarjetas de vidrio con su logo; aparecen en cascada.
4. **Mi historia** (`#historia`): línea de tiempo vertical que se dibuja con el scroll, con los 6 hitos actuales (Ingeniería en Informática 2018, Práctica Laboral UC 2020, Analítica CX 2021, Egreso 2021, Desarrollador Jr Asicom 2022, curso Google Cloud 2022). Cada hito: tarjeta 3D con imagen, logo (si tiene), título, subtítulo, fecha, descripción extendida y botón de enlace cuando existe (publicación en LinkedIn, certificado de Coursera).
5. **Proyectos** (`#proyectos`): párrafo introductorio actual y las 5 tarjetas 3D (Analítica CX, Rick and Morty, Juego básico con JS, Web del clima, Pokémon) con imagen, íconos de tecnologías, descripción y acción:
   - Analítica CX: sin botón, con el aviso de confidencialidad actual.
   - Web del clima: botón "Repositorio" (GitHub).
   - Resto: botón "Visitar sitio".
6. **Intereses** (`#intereses`): Viajar, Podcast y Videojuegos con sus íconos y textos actuales; el ícono tiene una animación suave al pasar el mouse.
7. **Contacto** (`#contacto`): formulario EmailJS (correo, nombre, tema, mensaje) siempre habilitado (se elimina el botón lápiz) y mapa de Buin (mismo iframe de Google Maps) con filtro de tema oscuro.
8. **Footer**: "Situación actual" (texto actual), "Tecnologías usadas" (pasa a Vue 3 + Vite, que es lo real tras el cambio), enlaces de navegación a las secciones, contactos (LinkedIn, GitHub, Teléfono) y "Todos los derechos reservados ©2022 Simon Ivan Bustamante Venegas" (se mantiene el texto).

Íconos: los de Material Design Icons que usa hoy la web se reemplazan por SVG en línea equivalentes (casa, LinkedIn, GitHub, teléfono, avión, micrófono, control de juego, Google), para no cargar la fuente completa de íconos.

### Se elimina

- Ruta `/curriculum` y su componente (mostraba un PDF de demostración de PDFTron, no estaba en el menú).
- Carpeta `public/webviewer` (106 MB).
- Dependencias sin uso visible: `@pdftron/webviewer`, `vue-pdf`, `axios`, `vue-axios`, `file-saver`, `vuex`, `vue-router`, `register-service-worker`, `vuetify` y todo el tooling de Vue CLI/Babel/sass.
- Service worker (PWA por defecto de la plantilla).
- Componentes sin uso: `HelloWorld.vue`, `imgPresentacion.vue`, `loadingPage.vue`, `compNoUsados/`.

El PDF `src/assets/document/SimonBustamanteVenegas_CV_Ultimo.pdf` se conserva en el repositorio, sin enlazar.

Las rutas antiguas `/proyectos` y `/contacto` dejan de existir como páginas; quien llegue con un enlace antiguo debe ver la página principal (configurar el hosting para redirigir a `index.html`, como hoy con el modo history).

## 2. Sistema visual

### Colores (tokens CSS)

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#070a18` | Fondo principal |
| `--bg-alt` | `#0b1020` | Secciones alternas |
| `--violet` | `#8b5cf6` | Acento |
| `--cyan` | `#22d3ee` | Enlaces, etiquetas, detalles |
| `--pink` | `#ec4899` | Solo aurora y brillo del nombre |
| `--text` | `#e8ecff` | Texto principal |
| `--text-muted` | `#a5b0d6` | Texto secundario |
| `--grad` | `linear-gradient(90deg, #8b5cf6, #22d3ee)` | Botones, subrayados, bordes |
| `--glass-bg` | `rgba(255,255,255,.05)` | Fondo de tarjetas de vidrio |
| `--glass-border` | `rgba(255,255,255,.12)` | Borde de tarjetas de vidrio |
| `--radius` | `16px` | Bordes redondeados |

### Tipografía

- Títulos: **Space Grotesk** (600/700).
- Texto: **Inter** (400/500/600).
- Ambas desde Google Fonts con `display=swap`.

### Componentes reutilizables

- **SectionTitle**: etiqueta pequeña en cian con número ("02 · CONOCIMIENTOS") + título grande + subrayado degradado que se dibuja al aparecer.
- **GlassCard**: fondo translúcido con `backdrop-filter: blur`, borde sutil, radio 16 px.
- **TiltCard**: GlassCard con inclinación 3D según la posición del mouse (máx. ~10°) y borde degradado giratorio visible al hacer hover. Solo en Historia y Proyectos.
- **AppButton**: variante principal (relleno degradado, resplandor al hover; magnético en el inicio) y secundaria (solo borde).
- **AuroraBackground**: manchas de color difuminadas animadas + canvas de estrellas.

### Animaciones elegidas

1. Aurora viva con estrellas (fondo del inicio).
2. Frase del inicio que se escribe una sola vez.
3. Luz que sigue al cursor (solo dispositivos con puntero fino).
4. Tarjetas 3D con borde animado (Historia y Proyectos).
5. Aparición al hacer scroll, en cascada, en todas las secciones.
6. Línea de tiempo que se dibuja con el scroll.
7. Foto con anillo giratorio y tecnologías flotando.

Descartado: números que cuentan.

### Responsive y accesibilidad

- Celular: una columna; en el inicio la foto va arriba de la frase; la línea de tiempo se alinea a la izquierda. Sin inclinación 3D ni luz de cursor en pantallas táctiles.
- `prefers-reduced-motion: reduce`: se desactivan todas las animaciones (la frase aparece completa, el contenido se muestra sin transiciones, la aurora queda estática y sin estrellas en movimiento).
- Contraste de texto AA sobre fondo oscuro; foco visible en enlaces y botones; imágenes con `alt`; el canvas y los adornos con `aria-hidden`.

## 3. Arquitectura técnica

- **Vite + Vue 3** con `<script setup>`. Una sola vista, sin router.
- Dependencia de ejecución: `@emailjs/browser` (versión actual). Desarrollo: `vite`, `@vitejs/plugin-vue`.
- Scripts: `npm run dev` (desarrollo), `npm run build`, `npm run preview`. Se elimina el parche `--openssl-legacy-provider`.

### Organización

```
index.html
vite.config.js
src/
  main.js
  App.vue
  data/
    perfil.js          nombre, correo, presentación, redes, frase del inicio
    conocimientos.js   9 tecnologías (nombre + logo)
    historia.js        6 hitos
    proyectos.js       intro + 5 proyectos
    intereses.js       3 intereses
    footer.js          situación actual, tecnologías usadas, copyright
  components/
    sections/  NavBar, Hero, SobreMi, Conocimientos, Historia,
               Proyectos, Intereses, Contacto, SiteFooter
    ui/        SectionTitle, GlassCard, TiltCard, AppButton,
               AuroraBackground, IconSvg
  composables/
    useReducedMotion.js  detecta prefers-reduced-motion
    useReveal.js         IntersectionObserver para aparición en cascada
    useTilt.js           inclinación 3D por mouse
    useTypewriter.js     escritura única de la frase
    useCursorGlow.js     luz que sigue al cursor
    useActiveSection.js  marca en el menú la sección visible
  styles/
    tokens.css, base.css
  assets/   mismas imágenes actuales
```

Los textos de `data/` se copian literalmente desde los componentes actuales (incluidas faltas de ortografía existentes, ya que el contenido no se modifica en este trabajo).

### Formulario de contacto

- Campos: correo, nombre, tema, mensaje. Mismos parámetros hacia EmailJS (`from_email`, `from_name`, `subject`, `message`) y mismas credenciales (servicio `service_7t3unqt`, plantilla `template_3ndzi0v`, clave pública actual).
- Validación antes de enviar: todos los campos obligatorios y formato de correo válido; mensajes de error bajo cada campo.
- Estado "Enviando…" con el botón deshabilitado.
- Resultado mostrado dentro del formulario: éxito ("Tu correo ha sido enviado a Simon Bustamante Venegas") o error ("Ocurrió un problema al enviar el correo"); en éxito se limpian los campos. Sin `alert()`.

## 4. Verificación

- `npm install` y `npm run build` sin errores ni advertencias relevantes.
- Revisión en el navegador en escritorio (≈1440 px) y celular (375 px): todas las secciones, animaciones, menú y scroll a anclas.
- Revisión con reducción de movimiento activada.
- Lista de control: cada texto, imagen y enlace de la web actual aparece en la nueva.
- Formulario: se prueba la validación; **no se envía un correo real** sin autorización explícita.
