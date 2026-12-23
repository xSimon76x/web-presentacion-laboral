import { describe, it, expect } from 'vitest'
import {
  crearEstado, abrir, cerrar, enfocar, minimizar, alternarMaximizar, mover, redimensionar, ventanaActiva,
  ajustarAlArea, TAM_MIN, PASO_CASCADA,
} from '@/escritorio/ventanas'

const area = { ancho: 1200, alto: 700 }
const app = (id, ancho = 600, alto = 400) => ({ id, ancho, alto })
const v = (estado, id) => estado.ventanas.find((x) => x.id === id)

describe('abrir', () => {
  it('abre centrada (corrida hacia arriba-izquierda) y la deja activa', () => {
    const e = abrir(crearEstado(), app('a'), area)
    expect(v(e, 'a')).toMatchObject({ x: 236, y: 86, ancho: 600, alto: 400, minimizada: false, maximizada: false })
    expect(ventanaActiva(e).id).toBe('a')
  })

  it('las siguientes se abren en cascada', () => {
    let e = abrir(crearEstado(), app('a'), area)
    e = abrir(e, app('b'), area)
    expect(v(e, 'b')).toMatchObject({ x: 236 + PASO_CASCADA, y: 86 + PASO_CASCADA })
    expect(ventanaActiva(e).id).toBe('b')
  })

  it('reabrir una ventana existente la restaura y la trae al frente sin duplicarla', () => {
    let e = abrir(crearEstado(), app('a'), area)
    e = abrir(e, app('b'), area)
    e = minimizar(e, 'a')
    e = abrir(e, app('a'), area)
    expect(e.ventanas).toHaveLength(2)
    expect(v(e, 'a').minimizada).toBe(false)
    expect(ventanaActiva(e).id).toBe('a')
  })

  it('no supera el área disponible', () => {
    const e = abrir(crearEstado(), app('grande', 2000, 1500), area)
    expect(v(e, 'grande')).toMatchObject({ x: 0, y: 0, ancho: 1200, alto: 700 })
  })
})

describe('foco y orden', () => {
  it('enfocar trae una ventana al frente', () => {
    let e = abrir(crearEstado(), app('a'), area)
    e = abrir(e, app('b'), area)
    e = enfocar(e, 'a')
    expect(ventanaActiva(e).id).toBe('a')
    expect(v(e, 'a').z).toBeGreaterThan(v(e, 'b').z)
  })

  it('enfocar una ventana inexistente no cambia nada', () => {
    const e = abrir(crearEstado(), app('a'), area)
    expect(enfocar(e, 'zzz')).toBe(e)
  })

  it('al minimizar, la activa pasa a ser la siguiente visible', () => {
    let e = abrir(crearEstado(), app('a'), area)
    e = abrir(e, app('b'), area)
    e = minimizar(e, 'b')
    expect(ventanaActiva(e).id).toBe('a')
    e = minimizar(e, 'a')
    expect(ventanaActiva(e)).toBeNull()
  })

  it('cerrar quita la ventana', () => {
    let e = abrir(crearEstado(), app('a'), area)
    e = abrir(e, app('b'), area)
    e = cerrar(e, 'b')
    expect(e.ventanas.map((x) => x.id)).toEqual(['a'])
    expect(ventanaActiva(e).id).toBe('a')
  })
})

describe('maximizar, mover y redimensionar', () => {
  it('alternarMaximizar maximiza, trae al frente y restaura', () => {
    let e = abrir(crearEstado(), app('a'), area)
    e = abrir(e, app('b'), area)
    e = alternarMaximizar(e, 'a')
    expect(v(e, 'a').maximizada).toBe(true)
    expect(ventanaActiva(e).id).toBe('a')
    e = alternarMaximizar(e, 'a')
    expect(v(e, 'a').maximizada).toBe(false)
  })

  it('mover mantiene la barra de título alcanzable', () => {
    let e = abrir(crearEstado(), app('a'), area)
    e = mover(e, 'a', 50, 60, area)
    expect(v(e, 'a')).toMatchObject({ x: 50, y: 60 })
    e = mover(e, 'a', -5000, -300, area)
    expect(v(e, 'a')).toMatchObject({ x: -520, y: 0 })
    e = mover(e, 'a', 9000, 9000, area)
    expect(v(e, 'a')).toMatchObject({ x: 1120, y: 660 })
  })

  it('redimensionar respeta el mínimo y el borde del área', () => {
    let e = abrir(crearEstado(), app('a'), area)
    e = redimensionar(e, 'a', 10, 10, area)
    expect(v(e, 'a')).toMatchObject({ ancho: TAM_MIN.ancho, alto: TAM_MIN.alto })
    e = redimensionar(e, 'a', 5000, 5000, area)
    expect(v(e, 'a')).toMatchObject({ ancho: 1200 - 236, alto: 700 - 86 })
  })
})

describe('ajustarAlArea', () => {
  it('reubica y achica las ventanas que quedan fuera cuando el área se reduce', () => {
    let e = abrir(crearEstado(), app('a'), area)
    e = mover(e, 'a', 900, 600, area)
    const chica = { ancho: 700, alto: 500 }
    e = ajustarAlArea(e, chica)
    expect(v(e, 'a')).toMatchObject({ ancho: 600, alto: 400, x: 100, y: 100 })
  })

  it('ignora un área sin tamaño (zona oculta al pasar a la vista simple)', () => {
    const e = abrir(crearEstado(), app('a'), area)
    expect(ajustarAlArea(e, { ancho: 0, alto: 0 })).toBe(e)
  })

  it('no toca las ventanas que caben', () => {
    const e = abrir(crearEstado(), app('a'), area)
    expect(ajustarAlArea(e, area).ventanas[0]).toEqual(e.ventanas[0])
  })

  it('redimensionar no supera el área aunque la ventana asome por la izquierda', () => {
    let e = abrir(crearEstado(), app('a'), area)
    e = mover(e, 'a', -400, 0, area)
    e = redimensionar(e, 'a', 5000, 400, area)
    expect(v(e, 'a').ancho).toBe(1200)
  })
})
