import { mdiAccountCircle, mdiCodeTags, mdiTimelineText, mdiFolderMultiple, mdiHeart, mdiEmailFast } from '@mdi/js'
import { navegacion } from '@/data/navegacion'

const titulo = (id) => navegacion.find((n) => n.id === id).titulo

// Una app por sección del portafolio: ícono, color del ícono y tamaño inicial de su ventana.
export const apps = [
  { id: 'sobre-mi', titulo: titulo('sobre-mi'), icono: mdiAccountCircle, color: '#8b5cf6', ancho: 620, alto: 600 },
  { id: 'conocimientos', titulo: titulo('conocimientos'), icono: mdiCodeTags, color: '#0891b2', ancho: 640, alto: 470 },
  { id: 'historia', titulo: titulo('historia'), icono: mdiTimelineText, color: '#d97706', ancho: 700, alto: 580 },
  { id: 'proyectos', titulo: titulo('proyectos'), icono: mdiFolderMultiple, color: '#2563eb', ancho: 860, alto: 620 },
  { id: 'intereses', titulo: titulo('intereses'), icono: mdiHeart, color: '#db2777', ancho: 760, alto: 500 },
  { id: 'contacto', titulo: titulo('contacto'), icono: mdiEmailFast, color: '#059669', ancho: 620, alto: 640 },
]

export const appPorId = new Map(apps.map((a) => [a.id, a]))
