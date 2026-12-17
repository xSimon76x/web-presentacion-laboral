import { describe, it, expect } from 'vitest'
import { totalChars, typedLines, splitHighlight } from '@/composables/useTypewriter'

const frase = ['Soy Simón,', 'diseño y desarrollo software.']

describe('totalChars', () => {
  it('suma los caracteres de todas las líneas', () => {
    expect(totalChars(frase)).toBe(10 + 29)
  })
})

describe('typedLines', () => {
  it('con 0 caracteres muestra una línea vacía', () => {
    expect(typedLines(frase, 0)).toEqual([''])
  })
  it('escribe dentro de la primera línea', () => {
    expect(typedLines(frase, 7)).toEqual(['Soy Sim'])
  })
  it('al completar la primera línea no abre la segunda', () => {
    expect(typedLines(frase, 10)).toEqual(['Soy Simón,'])
  })
  it('pasa a la segunda línea', () => {
    expect(typedLines(frase, 12)).toEqual(['Soy Simón,', 'di'])
  })
  it('con el total o más muestra todo', () => {
    expect(typedLines(frase, 39)).toEqual(frase)
    expect(typedLines(frase, 100)).toEqual(frase)
  })
})

describe('splitHighlight', () => {
  it('sin llegar a la palabra no destaca nada', () => {
    expect(splitHighlight('Soy ', 'Simón', 'Soy Simón,')).toEqual([{ texto: 'Soy ', destacado: false }])
  })
  it('destaca la parte escrita de la palabra', () => {
    expect(splitHighlight('Soy Si', 'Simón', 'Soy Simón,')).toEqual([
      { texto: 'Soy ', destacado: false },
      { texto: 'Si', destacado: true },
    ])
  })
  it('separa antes, palabra y después', () => {
    expect(splitHighlight('Soy Simón,', 'Simón', 'Soy Simón,')).toEqual([
      { texto: 'Soy ', destacado: false },
      { texto: 'Simón', destacado: true },
      { texto: ',', destacado: false },
    ])
  })
  it('línea sin la palabra queda igual', () => {
    expect(splitHighlight('diseño', 'Simón', 'diseño y desarrollo software.')).toEqual([
      { texto: 'diseño', destacado: false },
    ])
  })
})
