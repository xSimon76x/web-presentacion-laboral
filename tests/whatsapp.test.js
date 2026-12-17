import { describe, it, expect } from 'vitest'
import { armarMensajeWhatsapp, armarEnlaceWhatsapp } from '@/utils/whatsapp'

describe('armarMensajeWhatsapp', () => {
  it('sin datos usa un saludo genérico', () => {
    expect(armarMensajeWhatsapp({})).toBe('Hola Simón, vi tu portafolio y me gustaría contactarte.')
  })

  it('incluye nombre, tema y mensaje cuando existen', () => {
    const texto = armarMensajeWhatsapp({
      from_name: ' Ana ',
      subject: 'Oferta laboral',
      message: '¿Conversamos?',
    })
    expect(texto).toBe('Hola Simón, soy Ana.\nTema: Oferta laboral\n\n¿Conversamos?')
  })

  it('omite las partes vacías', () => {
    expect(armarMensajeWhatsapp({ from_name: '', subject: '  ', message: 'Hola!' })).toBe('Hola Simón.\n\nHola!')
  })

  it('agrega el correo si lo dejó', () => {
    expect(armarMensajeWhatsapp({ from_name: 'Ana', from_email: 'ana@mail.com' })).toBe(
      'Hola Simón, soy Ana.\nMi correo: ana@mail.com',
    )
  })
})

describe('armarEnlaceWhatsapp', () => {
  it('arma un enlace wa.me con solo dígitos y el texto codificado', () => {
    const url = armarEnlaceWhatsapp('+56 9 6462 1648', { from_name: 'Ana & Co' })
    expect(url).toBe(
      'https://wa.me/56964621648?text=' + encodeURIComponent('Hola Simón, soy Ana & Co.'),
    )
  })
})
