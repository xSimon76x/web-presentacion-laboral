import { describe, it, expect } from 'vitest'
import { grafo } from '@/grafo/datos'
import {
  hijosDe, tieneHijos, conectadosPorUso, idsVisibles, idsEnFoco, enlaceResaltado, alActivar, alEscape,
} from '@/grafo/estado'

const vacio = { expandida: null, seleccion: null }

describe('hijos', () => {
  it('Proyectos tiene 6 hijos; Sobre mí ninguno', () => {
    expect(hijosDe(grafo, 'seccion:proyectos')).toHaveLength(6)
    expect(tieneHijos(grafo, 'seccion:proyectos')).toBe(true)
    expect(tieneHijos(grafo, 'seccion:sobre-mi')).toBe(false)
  })

  it('conectadosPorUso funciona en ambos sentidos', () => {
    const finnflow = 'proyecto:6'
    expect([...conectadosPorUso(grafo, finnflow)].sort()).toEqual([
      'tecnologia:django', 'tecnologia:postgresql', 'tecnologia:react', 'tecnologia:typescript',
    ])
    expect(conectadosPorUso(grafo, 'tecnologia:react').has('proyecto:6')).toBe(true)
  })
})

describe('idsVisibles', () => {
  it('sin expansión: centro y 6 secciones', () => {
    expect(idsVisibles(grafo, vacio).size).toBe(7)
  })

  it('con Proyectos expandida suma sus 6 proyectos', () => {
    const v = idsVisibles(grafo, { expandida: 'seccion:proyectos', seleccion: null })
    expect(v.size).toBe(13)
    expect(v.has('proyecto:6')).toBe(true)
  })

  it('al seleccionar un proyecto aparecen sus tecnologías', () => {
    const v = idsVisibles(grafo, { expandida: 'seccion:proyectos', seleccion: 'proyecto:6' })
    expect(v.has('tecnologia:typescript')).toBe(true)
    expect(v.has('tecnologia:react')).toBe(true)
  })

  it('al seleccionar una tecnología aparecen los proyectos que la usan', () => {
    const v = idsVisibles(grafo, { expandida: 'seccion:conocimientos', seleccion: 'tecnologia:react' })
    expect(v.has('proyecto:6')).toBe(true)
    expect(v.has('proyecto:4')).toBe(true)
  })
})

describe('idsEnFoco y enlaceResaltado', () => {
  it('sin expansión ni selección no atenúa nada', () => {
    expect(idsEnFoco(grafo, vacio)).toBeNull()
  })

  it('con Proyectos expandida enfoca centro, sección e hijos', () => {
    const f = idsEnFoco(grafo, { expandida: 'seccion:proyectos', seleccion: null })
    expect(f.has('centro')).toBe(true)
    expect(f.has('seccion:proyectos')).toBe(true)
    expect(f.has('proyecto:1')).toBe(true)
    expect(f.has('seccion:historia')).toBe(false)
  })

  it('resalta solo enlaces usa de la selección', () => {
    const usa = { desde: 'proyecto:6', hasta: 'tecnologia:react', tipo: 'usa' }
    const estructura = { desde: 'seccion:proyectos', hasta: 'proyecto:6', tipo: 'estructura' }
    expect(enlaceResaltado(usa, 'proyecto:6')).toBe(true)
    expect(enlaceResaltado(usa, 'tecnologia:react')).toBe(true)
    expect(enlaceResaltado(usa, null)).toBe(false)
    expect(enlaceResaltado(estructura, 'proyecto:6')).toBe(false)
  })
})

describe('alActivar y alEscape', () => {
  it('una sección con hijos se expande y se colapsa', () => {
    const a = alActivar(grafo, vacio, 'seccion:proyectos')
    expect(a).toEqual({ expandida: 'seccion:proyectos', seleccion: null })
    expect(alActivar(grafo, a, 'seccion:proyectos')).toEqual(vacio)
  })

  it('Sobre mí, Contacto y el centro abren panel sin expandir', () => {
    const e = { expandida: 'seccion:proyectos', seleccion: null }
    expect(alActivar(grafo, e, 'seccion:sobre-mi')).toEqual({ expandida: null, seleccion: 'seccion:sobre-mi' })
    expect(alActivar(grafo, vacio, 'centro')).toEqual({ expandida: null, seleccion: 'centro' })
  })

  it('un hijo abre su panel y deja expandida a su sección', () => {
    expect(alActivar(grafo, vacio, 'proyecto:6')).toEqual({ expandida: 'seccion:proyectos', seleccion: 'proyecto:6' })
  })

  it('una tecnología sin sección mantiene la expansión actual', () => {
    const e = { expandida: 'seccion:proyectos', seleccion: 'proyecto:6' }
    expect(alActivar(grafo, e, 'tecnologia:typescript')).toEqual({
      expandida: 'seccion:proyectos', seleccion: 'tecnologia:typescript',
    })
  })

  it('un id desconocido no cambia el estado', () => {
    expect(alActivar(grafo, vacio, 'nada')).toBe(vacio)
  })

  it('Escape cierra primero el panel y luego colapsa', () => {
    const e = { expandida: 'seccion:proyectos', seleccion: 'proyecto:6' }
    const paso1 = alEscape(e)
    expect(paso1).toEqual({ expandida: 'seccion:proyectos', seleccion: null })
    expect(alEscape(paso1)).toEqual(vacio)
    expect(alEscape(vacio)).toBe(vacio)
  })
})
