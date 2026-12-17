# Escritorio tipo sistema operativo (glass futurista) — Diseño

Rama `rediseno-escritorio`, creada desde `rediseno-red-nodos` para reutilizar los componentes de contenido (paneles y vista lista). La red de nodos se elimina de esta rama; su rama queda intacta.

## Decisiones del usuario

- Estilo: **Glass futurista** (vidrio esmerilado sobre el fondo aurora animado).
- Ventanas: **como un SO real** (varias abiertas, arrastrar, minimizar al dock, maximizar, la tocada pasa al frente; en celular cada app a pantalla completa).
- Extras: **pantalla de arranque** (sin terminal, buscador ni widgets).

## Experiencia

1. **Arranque** (~2 s): logo "SB." grande, barra de progreso y tres líneas que aparecen ("Iniciando escritorio…", "Cargando proyectos…", "Listo."). Clic o cualquier tecla lo salta. Solo la primera vez por sesión (`sessionStorage`), nunca con movimiento reducido.
2. **Escritorio**: fondo aurora; barra de menú de vidrio arriba (32 px: "SB.", título de la app activa, botón "Vista simple" → `#lista`, fecha y hora en `es-CL`); íconos de escritorio en columna a la izquierda (doble clic, Enter o Espacio abren); dock de vidrio abajo con las 6 apps (aumento al pasar el mouse, punto bajo las abiertas; clic abre/restaura/enfoca, o minimiza si ya es la activa).
3. Tras el arranque se abre sola la ventana **Sobre mí**.
4. **Apps** (una por sección, títulos de `src/data/navegacion.js`):
   - Sobre mí: saludo, frase tipeada, rol + perfil (foto, presentación, correo, redes) + situación actual y créditos.
   - Conocimientos: las 12 tecnologías como íconos estilo carpeta.
   - Mi historia: lista de los 7 hitos (fecha + título); al elegir uno, su detalle con "← Atrás".
   - Proyectos: texto de introducción + 6 tarjetas estilo explorador; al elegir una, su detalle con "← Atrás".
   - Intereses: las 4 tarjetas.
   - Contacto: formulario (EmailJS), WhatsApp y mapa.
5. **Ventanas**: barra de título con botones cerrar / minimizar / maximizar; arrastrar por la barra (no fuera del área: la barra de título siempre queda alcanzable); doble clic en la barra maximiza; cambiar tamaño desde la esquina inferior derecha (mínimo 320×240); apertura en cascada; Esc cierra la ventana activa (salvo escribiendo en un campo con texto).
6. **Celular (< 768 px)**: pantalla de inicio con la cuadrícula de íconos (un toque abre), sin dock; la app activa ocupa toda la pantalla bajo la barra de menú, con "← Volver" que la cierra. Sin arrastre ni cambio de tamaño.
7. **Vista simple** (`#lista`): la vista lista existente, con barra "Volver al escritorio".

## Arquitectura

- `src/escritorio/ventanas.js` — lógica pura e inmutable: `crearEstado`, `abrir`, `cerrar`, `enfocar`, `minimizar`, `alternarMaximizar`, `mover`, `redimensionar`, `ventanaActiva`. Probada con Vitest.
- `src/escritorio/apps.js` — registro de las 6 apps (id, título, ícono, color, tamaño inicial).
- `src/components/escritorio/` — `PantallaArranque`, `BarraMenu`, `IconosEscritorio`, `Dock`, `VentanaApp`, `apps/*`.
- `src/components/contenido/` — paneles y vista lista reutilizados (movidos desde `components/red`), `BarraSuperior` simplificada.
- `src/composables/useMedia.js` — media query reactiva.
- Se elimina `d3-force`, la red y su lógica; los créditos vuelven a `['Vue 3', 'Vite']`.

## Restricciones

Contenido verbatim desde `src/data` (incluido "Javacript"); sin inventar textos de contenido. Accesible por teclado (ventanas `role="dialog"` no modales con `aria-labelledby`, foco a la ventana al activarse y de vuelta al dock/ícono al cerrar). Movimiento reducido: sin arranque ni animaciones de ventanas. Nunca enviar correos reales en pruebas.
