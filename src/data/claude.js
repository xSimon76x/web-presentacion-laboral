import { mdiPuzzle, mdiViewDashboard, mdiFolderMultiple } from '@mdi/js'

export const claude = {
  titulo: 'Desarrollo con Claude',
  intro: 'Manejo Claude, la inteligencia artificial de Anthropic, como herramienta de trabajo.',
  capacidades: [
    {
      nombre: 'Skills',
      icono: mdiPuzzle,
      descripcion: 'Instrucciones reutilizables para que Claude realice una tarea siempre con el mismo criterio.',
    },
    {
      nombre: 'Artefactos',
      icono: mdiViewDashboard,
      descripcion: 'Páginas, documentos y herramientas interactivas creadas con Claude, listas para usar y compartir.',
    },
    {
      nombre: 'Proyectos',
      icono: mdiFolderMultiple,
      descripcion: 'Espacios de trabajo que reúnen instrucciones, archivos y conversaciones de un mismo tema.',
    },
  ],
}
