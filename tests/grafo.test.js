import { describe, it, expect } from 'vitest'
import { construirGrafo, normalizarTecnologia } from '@/grafo/construirGrafo'
import { grafo } from '@/grafo/datos'
import { proyectos } from '@/data/proyectos'

const porTipo = (tipo) => grafo.nodos.filter((n) => n.tipo === tipo)

describe('normalizarTecnologia', () => {
  it('unifica variantes del mismo nombre', () => {
    expect(normalizarTecnologia('Javacript')).toBe('javascript')
    expect(normalizarTecnologia('JavaScript')).toBe('javascript')
    expect(normalizarTecnologia('React JS')).toBe('react')
    expect(normalizarTecnologia('Bulma Css')).toBe('bulma')
    expect(normalizarTecnologia('SQL Server')).toBe('sqlserver')
    expect(normalizarTecnologia('PostgreSQL')).toBe('postgresql')
  })
})

describe('construirGrafo con los datos reales', () => {
  it('tiene la cantidad esperada de nodos por tipo', () => {
    expect(porTipo('centro')).toHaveLength(1)
    expect(porTipo('seccion').map((n) => n.etiqueta)).toEqual([
      'Sobre mí', 'Conocimientos', 'Mi historia', 'Proyectos', 'Intereses',
    ])
    expect(porTipo('proyecto')).toHaveLength(6)
    expect(porTipo('hito')).toHaveLength(7)
    expect(porTipo('interes')).toHaveLength(4)
    expect(porTipo('tecnologia')).toHaveLength(15)
  })

  it('los ids de nodos y enlaces son únicos y porId los indexa', () => {
    const ids = grafo.nodos.map((n) => n.id)
    expect(new Set(ids).size).toBe(ids.length)
    const idsEnlaces = grafo.enlaces.map((e) => e.id)
    expect(new Set(idsEnlaces).size).toBe(idsEnlaces.length)
    expect(grafo.porId.size).toBe(ids.length)
  })

  it('todos los enlaces apuntan a nodos existentes', () => {
    for (const e of grafo.enlaces) {
      expect(grafo.porId.has(e.desde)).toBe(true)
      expect(grafo.porId.has(e.hasta)).toBe(true)
    }
  })

  it('JavaScript es un solo nodo con la etiqueta de Conocimientos', () => {
    const js = grafo.porId.get('tecnologia:javascript')
    expect(js.etiqueta).toBe('Javacript')
    expect(js.datos.enConocimientos).toBe(true)
    expect(js.padre).toBe('seccion:conocimientos')
  })

  it('las tecnologías que solo están en proyectos no cuelgan de Conocimientos', () => {
    for (const clave of ['typescript', 'bootstrap', 'phaser']) {
      const n = grafo.porId.get(`tecnologia:${clave}`)
      expect(n.datos.enConocimientos).toBe(false)
      expect(n.padre).toBeNull()
      expect(grafo.enlaces.some((e) => e.tipo === 'estructura' && e.hasta === n.id)).toBe(false)
    }
  })

  it('cada proyecto se enlaza con todas sus tecnologías', () => {
    for (const p of proyectos) {
      const usa = grafo.enlaces
        .filter((e) => e.tipo === 'usa' && e.desde === `proyecto:${p.id}`)
        .map((e) => e.hasta)
        .sort()
      const esperadas = p.tecnologias.map((t) => `tecnologia:${normalizarTecnologia(t.nombre)}`).sort()
      expect(usa).toEqual(esperadas)
    }
  })

  it('Sobre mí no tiene hijos y ya no hay sección Contacto', () => {
    expect(grafo.nodos.some((n) => n.padre === 'seccion:sobre-mi')).toBe(false)
    expect(grafo.porId.has('seccion:contacto')).toBe(false)
  })
})

describe('construirGrafo con datos mínimos', () => {
  it('arma nodos en orden y reutiliza la etiqueta de Conocimientos', () => {
    const g = construirGrafo({
      navegacion: [
        { id: 'inicio', titulo: 'Inicio' },
        { id: 'conocimientos', titulo: 'Conocimientos' },
        { id: 'proyectos', titulo: 'Proyectos' },
      ],
      perfil: { nombreDestacado: 'Ana' },
      conocimientos: [{ nombre: 'JS', logo: 'a.png' }],
      historia: [],
      intereses: [],
      proyectos: [{ id: 1, titulo: 'P', tecnologias: [{ nombre: 'JavaScript', logo: 'b.png' }] }],
    })
    expect(g.nodos.map((n) => n.id)).toEqual([
      'centro', 'seccion:conocimientos', 'seccion:proyectos', 'proyecto:1', 'tecnologia:javascript',
    ])
    expect(g.porId.get('centro').etiqueta).toBe('Ana')
    expect(g.porId.get('tecnologia:javascript').etiqueta).toBe('JS')
    expect(g.enlaces.map((e) => `${e.tipo}:${e.id}`)).toEqual([
      'estructura:centro->seccion:conocimientos',
      'estructura:centro->seccion:proyectos',
      'estructura:seccion:proyectos->proyecto:1',
      'estructura:seccion:conocimientos->tecnologia:javascript',
      'usa:proyecto:1->tecnologia:javascript',
    ])
  })
})
