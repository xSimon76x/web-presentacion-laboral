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
