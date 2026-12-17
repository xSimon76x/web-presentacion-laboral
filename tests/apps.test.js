import { describe, it, expect } from 'vitest'
import { apps, appPorId } from '@/escritorio/apps'
import { navegacion } from '@/data/navegacion'

describe('apps del escritorio', () => {
  it('hay una app por sección, en el orden y con los títulos de la navegación', () => {
    const secciones = navegacion.filter((n) => n.id !== 'inicio')
    expect(apps.map((a) => a.id)).toEqual(secciones.map((s) => s.id))
    expect(apps.map((a) => a.titulo)).toEqual(secciones.map((s) => s.titulo))
  })

  it('cada app tiene ícono, color y tamaño inicial, y se encuentra por id', () => {
    for (const a of apps) {
      expect(a.icono).toMatch(/^M/)
      expect(a.color).toMatch(/^#[0-9a-f]{6}$/i)
      expect(a.ancho).toBeGreaterThanOrEqual(320)
      expect(a.alto).toBeGreaterThanOrEqual(240)
      expect(appPorId.get(a.id)).toBe(a)
    }
  })
})
