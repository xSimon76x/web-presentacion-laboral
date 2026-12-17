import { describe, it, expect } from 'vitest'
import { etiquetaCorta, medidasNodo, MAX_ETIQUETA } from '@/grafo/medidas'

describe('medidas', () => {
  it('acorta etiquetas largas con puntos suspensivos', () => {
    expect(etiquetaCorta('Proyectos')).toBe('Proyectos')
    const larga = 'Architecting with Google Compute Engine'
    const corta = etiquetaCorta(larga)
    expect(corta).toHaveLength(MAX_ETIQUETA)
    expect(corta.endsWith('…')).toBe(true)
  })

  it('el centro es un círculo fijo y las tecnologías reservan espacio para el logo', () => {
    expect(medidasNodo({ tipo: 'centro', etiqueta: 'Simón' })).toEqual({ ancho: 96, alto: 96, radio: 64 })
    const sinLogo = medidasNodo({ tipo: 'proyecto', etiqueta: 'Vue' })
    const conLogo = medidasNodo({ tipo: 'tecnologia', etiqueta: 'Vue' })
    expect(conLogo.ancho - sinLogo.ancho).toBe(20)
    expect(conLogo.radio).toBeGreaterThanOrEqual(conLogo.alto)
    expect(conLogo.radio).toBeGreaterThanOrEqual(conLogo.ancho / 2)
  })

  it('las secciones son más altas que los hijos', () => {
    expect(medidasNodo({ tipo: 'seccion', etiqueta: 'Proyectos' }).alto).toBe(40)
    expect(medidasNodo({ tipo: 'hito', etiqueta: 'Proyectos' }).alto).toBe(32)
  })
})
