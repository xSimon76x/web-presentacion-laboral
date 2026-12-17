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
    .replace(/[\u0300-\u036f]/g, '')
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
