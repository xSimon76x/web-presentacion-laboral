# Portafolio — Simón Bustamante (versión "Escritorio")

Portafolio personal presentado como un **escritorio tipo sistema operativo** de vidrio: pantalla de arranque, barra de menú con reloj, íconos, dock y una ventana por sección (Sobre mí, Conocimientos, Mi historia, Proyectos, Intereses y Contacto). En el celular se comporta como la pantalla de inicio de un teléfono. Incluye una **Vista simple** (`#lista`) para leer todo de corrido.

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
| `src/grafo/` | `construirGrafo`: organiza el contenido (perfil, proyectos, hitos, tecnologías, intereses) para los paneles |
| `src/escritorio/` | Lógica de las ventanas (abrir, enfocar, minimizar, maximizar, mover, redimensionar) y registro de apps |
| `src/components/escritorio/` | Arranque, barra de menú, íconos, dock, ventana y el contenido de cada app |
| `src/components/contenido/` | Paneles de contenido reutilizados y la vista simple |
| `src/components/ui/` | Botón, ícono y fondo animado |
| `tests/` | Pruebas de datos, grafo, ventanas, apps y utilidades |

## Cómo se usa

- Doble clic en un ícono del escritorio (o **Enter**) o un clic en el dock abre la app.
- Las ventanas se arrastran por su barra de título, cambian de tamaño desde la esquina inferior derecha y tienen botones para cerrar, minimizar y maximizar (doble clic en la barra también maximiza).
- **Esc** cierra la ventana activa. Clic en una app abierta del dock la minimiza.
- La pantalla de arranque se salta con un clic o una tecla y solo aparece una vez por visita.
- En el celular, un toque abre la app a pantalla completa y "Volver" regresa al inicio.

## Contacto

El formulario usa EmailJS y un botón de WhatsApp. Si EmailJS responde "Invalid grant", hay que reconectar la cuenta de Gmail en el panel de EmailJS (Email Services).

## Publicación

Es una SPA estática: publica la carpeta `dist/`. La vista lista usa `#lista`, así que no requiere configuración de rutas en el hosting.
