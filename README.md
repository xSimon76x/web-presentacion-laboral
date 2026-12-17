# web-presentacion-laboral

Portafolio personal de Simón Bustamante, hecho con Vue 3 + Vite.

## Requisitos

Node.js 20.19 o superior.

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
| `navegacion.js` | Enlaces del menú de navegación |
| `logos.js` | Logos de tecnologías reutilizados en varias secciones |

## Publicación

Es una sola página: el hosting debe servir `index.html` para cualquier ruta
(así los enlaces antiguos como `/proyectos` o `/contacto` llegan a la página principal).
