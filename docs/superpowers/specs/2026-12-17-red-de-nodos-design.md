# Portafolio "Red de nodos" — Diseño

**Fecha:** 2026-12-17
**Rama:** `rediseno-red-nodos` (parte de `rediseno-aurora` en el commit 8ff90e4; la versión Aurora no se modifica)
**Estado:** aprobado por el usuario

## Objetivo

Una versión alternativa, innovadora y tecnológica del portafolio: la página es un **grafo de conocimiento interactivo en 2D**. Simón está al centro; las secciones son nodos; al abrirlas se despliegan sus elementos (proyectos, hitos, tecnologías, intereses) y cada elemento abre un panel con su detalle. Debe mostrar **todo el contenido actual** de `src/data` sin cambiar textos.

## Decisiones tomadas

| Tema | Decisión |
|---|---|
| Concepto | Red de nodos (opción P), sobre estética oscura espacial |
| Profundidad | Dos niveles: sección → hijos → panel de detalle |
| Dimensión | 2D con física (`d3-force`), dibujado en SVG |
| Acceso rápido | Grafo en todas las pantallas + botón fijo "Vista lista" |
| Stack | Vue 3 + Vite + CSS propio (igual que Aurora); se agrega solo `d3-force` |
| Contenido | Reutiliza `src/data/*` tal cual (textos verbatim, incluido "Javacript") |

## Modelo del grafo

Se construye con una función pura `construirGrafo(datos)` en `src/grafo/construirGrafo.js` → `{ nodos, enlaces }`.

**Tipos de nodo** (`tipo`) y color:

| tipo | Ejemplos | Color |
|---|---|---|
| `centro` | Simón | degradado violeta → cian |
| `seccion` | Sobre mí, Conocimientos, Mi historia, Proyectos, Intereses, Contacto | violeta `#a78bfa` |
| `proyecto` | 6 proyectos (`proyectos.js`) | cian `#22d3ee` |
| `hito` | 7 hitos (`historia.js`) | ámbar `#fbbf24` |
| `tecnologia` | unión de `conocimientos.js` + tecnologías de los proyectos | rosa `#f472b6` |
| `interes` | 4 intereses (`intereses.js`) | verde `#34d399` |

**Ids estables:** `centro`, `seccion:<id-navegacion>`, `proyecto:<id>`, `hito:<id>`, `tecnologia:<clave>`, `interes:<id>`.

**Tecnologías sin duplicados:** la clave se normaliza (minúsculas, sin tildes, sin espacios ni puntos, más alias: `javacript`/`javascript`/`js` → `javascript`; `reactjs`/`react` → `react`; `vuejs`/`vue` → `vue`; `bulmacss`/`bulma` → `bulma`). La etiqueta mostrada es la de `conocimientos.js` si existe (verbatim), si no la del proyecto. Cada tecnología guarda `enConocimientos: boolean`.

**Enlaces** (`tipo`):
- `estructura`: centro → cada sección; sección → cada hijo (Proyectos → proyectos, Mi historia → hitos, Conocimientos → tecnologías con `enConocimientos`, Intereses → intereses).
- `usa`: proyecto → tecnología (de `proyecto.tecnologias`). Las tecnologías que solo aparecen en proyectos (Bootstrap, Phaser, TypeScript) cuelgan de Conocimientos solo mediante estos enlaces, no con `estructura`.

Sobre mí y Contacto no tienen hijos: su clic abre el panel directamente.

## Experiencia

**Carga:** fondo espacial oscuro (estrellas en canvas, reutilizando la idea de `AuroraBackground`) y luz difusa violeta/cian. Al centro se escribe "Soy Simón, desarrollador Full Stack." (`useTypewriter`, `perfil.frase`) con el rol `perfil.rol` y la foto; luego "brotan" los 6 nodos de sección desde el centro.

**Interacción:**
- Clic en sección con hijos → se expande: aparecen sus hijos alrededor; el resto del grafo se atenúa (opacidad 0.3). Clic de nuevo o Esc → colapsa. Solo una sección expandida a la vez.
- Clic en un hijo (o en Sobre mí / Contacto / Simón) → se abre el **panel de detalle**: a la derecha en pantallas ≥ 900 px (ancho 420 px), como hoja inferior en celular (alto 75 vh). Esc o ✕ cierra el panel.
- Al abrir un proyecto se resaltan sus enlaces `usa` (rosa) y sus tecnologías; al abrir una tecnología se resaltan los proyectos que la usan. Así las tecnologías se ven conectadas entre proyectos.
- Física: los nodos flotan suavemente; se pueden arrastrar; pan arrastrando el fondo y zoom con rueda / pellizco; botón "Recentrar".
- Barra superior mínima: "SB." a la izquierda; a la derecha botones "Recentrar" y "Vista lista".

**Paneles** (contenido verbatim de `src/data`):
- Simón / Sobre mí: foto, nombre completo, `perfil.presentacion`, redes, y `footer.situacionActual`.
- Proyecto: imagen, título, descripción, tecnologías como chips (clic en chip → foco en ese nodo), acción (`confidencial` → aviso; `sitio` / `repositorio` → botón externo).
- Hito: imagen, fecha, título, subtítulo, logo, descripción, enlace si existe (LinkedIn, video, certificado).
- Tecnología: logo, nombre y lista de proyectos que la usan (clic → abre ese proyecto).
- Interés: ícono, título, descripción.
- Contacto: el mismo formulario (EmailJS + botón WhatsApp, reutilizando `validarContacto` y `armarEnlaceWhatsapp`) y la ubicación con el mapa.
- Pie del panel Sobre mí: créditos `footer.copyright` + `footer.autor` y "Tecnologías usadas" (`footer.tecnologiasUsadas`, actualizado a `Vue 3`, `Vite`, `d3-force`).

**Vista lista:** botón fijo que reemplaza el grafo por una página de lectura con todo el contenido en orden (Sobre mí, Conocimientos, Mi historia, Proyectos, Intereses, Contacto, pie), con el mismo estilo oscuro y chips de colores por tipo. Botón "Volver a la red". El estado se refleja en la URL (`#lista`) para poder compartirla.

## Accesibilidad y movimiento

- Cada nodo es un `<g role="button" tabindex="0" aria-label="...">`; Tab recorre nodos visibles, Enter/Espacio activa, Esc cierra panel → colapsa sección.
- El panel es un `role="dialog"` con `aria-labelledby`; al abrir recibe el foco y al cerrar lo devuelve al nodo.
- `prefers-reduced-motion`: sin flotación ni animación de brote; la simulación se ejecuta hasta estabilizarse antes de mostrar (posiciones estáticas); el texto aparece completo.
- Contraste AA en etiquetas y paneles; foco visible en nodos.
- La Vista lista es HTML semántico (`h2`, listas, `article`), legible por lectores de pantalla y buscadores.

## Arquitectura (archivos)

- `src/grafo/construirGrafo.js` — función pura datos → `{ nodos, enlaces }` (+ `normalizarTecnologia`).
- `src/grafo/useSimulacion.js` — composable que envuelve `d3-force` (fuerzas: enlace, carga, colisión, centro), expansión/colapso, arrastre; respeta reduced motion; se detiene al desmontar.
- `src/grafo/usePanZoom.js` — pan y zoom del SVG (rueda, arrastre, pellizco), recentrar.
- `src/components/red/RedNodos.vue` — SVG del grafo (enlaces, nodos, etiquetas), estados atenuado/resaltado.
- `src/components/red/NodoRed.vue` — un nodo (forma pill con brillo según tipo).
- `src/components/red/PanelDetalle.vue` — contenedor del panel (lado / hoja inferior) + subcomponentes por tipo en `src/components/red/paneles/` (`PanelPerfil`, `PanelProyecto`, `PanelHito`, `PanelTecnologia`, `PanelInteres`, `PanelContacto`).
- `src/components/red/VistaLista.vue` — vista de lectura.
- `src/components/red/IntroCentro.vue` — frase tipeada + rol + foto en el centro.
- `src/App.vue` — orquesta: fondo, barra superior, red o lista, panel.
- Se reutilizan: `IconSvg`, `AppButton`, `useTypewriter`, `useReducedMotion`, `utils/*`, `src/data/*`, estilos base/tokens (ajustando paleta).
- Se eliminan de esta rama los componentes de secciones Aurora que ya no se usan (siguen en `rediseno-aurora`).

## Pruebas

- Vitest para `construirGrafo`: cantidad de nodos por tipo (1 centro, 6 secciones, 6 proyectos, 7 hitos, 4 intereses); tecnologías sin duplicados ("Javacript" y "JavaScript" son un solo nodo); cada proyecto tiene enlaces `usa` hacia todas sus tecnologías; cada nodo de enlace existe; Sobre mí y Contacto sin hijos.
- Las pruebas existentes (`data`, `typewriter`, `validarContacto`, `whatsapp`) siguen pasando.
- Verificación en navegador: escritorio y 375 px, expandir/colapsar, paneles de cada tipo, resaltado de tecnologías, Vista lista, teclado, sin errores de consola. No se envía un correo real.

## Fuera de alcance

- Modo 3D, sonido, búsqueda dentro del grafo, persistir posiciones entre visitas.
- Cambiar textos del contenido.
