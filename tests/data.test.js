import { describe, it, expect } from 'vitest'
import { navegacion } from '@/data/navegacion'
import { perfil, redes } from '@/data/perfil'
import { conocimientos } from '@/data/conocimientos'
import { historia } from '@/data/historia'
import { proyectos, proyectosIntro, avisoConfidencial } from '@/data/proyectos'
import { intereses } from '@/data/intereses'
import { claude } from '@/data/claude'
import { footer } from '@/data/footer'

const esUrl = (u) => /^(https:\/\/|mailto:)/.test(u)

describe('contenido', () => {
  it('menú con las 6 secciones en orden', () => {
    expect(navegacion.map((n) => n.id)).toEqual([
      'inicio', 'sobre-mi', 'conocimientos', 'historia', 'proyectos', 'intereses',
    ])
  })

  it('perfil completo', () => {
    expect(perfil.nombreCompleto).toBe('Simon Iván Bustamante Venegas')
    expect(perfil.correo).toBe('simonbustamante21@gmail.com')
    expect(perfil.frase).toEqual(['Soy Simón,', 'Desarrollador Full Stack.'])
    expect(perfil.frase[0]).toContain(perfil.nombreDestacado)
    expect(perfil.presentacion.length).toBeGreaterThan(200)
    expect(perfil.foto).toBeTruthy()
  })

  it('3 redes con enlaces válidos', () => {
    expect(redes.map((r) => r.nombre)).toEqual(['Linkedin', 'GitHub', 'WhatsApp'])
    expect(new URL(redes[2].url).searchParams.get('text')).toBe('Hola Simón, vi tu portafolio y me gustaría contactarte.')
    redes.forEach((r) => {
      expect(esUrl(r.url)).toBe(true)
      expect(r.icono).toMatch(/^M/)
    })
  })

  it('12 conocimientos con logo', () => {
    expect(conocimientos).toHaveLength(12)
    conocimientos.forEach((c) => expect(c.logo).toBeTruthy())
  })

  it('Claude con skills, artefactos y proyectos', () => {
    expect(claude.capacidades.map((c) => c.nombre)).toEqual(['Skills', 'Artefactos', 'Proyectos'])
    claude.capacidades.forEach((c) => {
      expect(c.icono).toMatch(/^M/)
      expect(c.descripcion).toBeTruthy()
    })
  })

  it('7 hitos con imagen y descripción', () => {
    expect(historia).toHaveLength(7)
    historia.forEach((h) => {
      expect(h.imagen).toBeTruthy()
      expect(h.descripcion.length).toBeGreaterThan(50)
      if (h.enlace) expect(esUrl(h.enlace.url)).toBe(true)
    })
    expect(historia.filter((h) => h.enlace)).toHaveLength(3)
  })

  it('6 proyectos con acción coherente', () => {
    expect(proyectosIntro).toBeTruthy()
    expect(avisoConfidencial).toBeTruthy()
    expect(proyectos).toHaveLength(6)
    proyectos.forEach((p) => {
      expect(p.tecnologias.length).toBeGreaterThan(0)
      if (p.accion.tipo === 'confidencial') expect(p.accion.url).toBeUndefined()
      else expect(esUrl(p.accion.url)).toBe(true)
    })
    expect(proyectos.map((p) => p.accion.tipo)).toEqual([
      'confidencial', 'confidencial', 'sitio', 'sitio', 'repositorio', 'sitio',
    ])
  })

  it('4 intereses', () => {
    expect(intereses.map((i) => i.titulo)).toEqual(['Viajar', 'Podcast', 'Videojuegos', 'Gimnasio'])
  })

  it('ubicación y footer', () => {
    expect(perfil.ubicacion).toBe('Buin, Región Metropolitana')
    expect(footer.tecnologiasUsadas).toEqual(['Vue 3', 'Vite'])
    expect(footer.copyright).toBe('Todos los derechos reservados ©2022')
  })
})
