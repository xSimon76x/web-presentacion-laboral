import { describe, it, expect } from 'vitest'
import { validarContacto } from '@/utils/validarContacto'

const valido = {
  from_email: 'persona@correo.cl',
  from_name: 'Persona',
  subject: 'Entrevista de trabajo',
  message: 'Hola Simón',
}

describe('validarContacto', () => {
  it('sin errores cuando todo está bien', () => {
    expect(validarContacto(valido)).toEqual({})
  })

  it('exige todos los campos (solo espacios cuenta como vacío)', () => {
    expect(validarContacto({ from_email: ' ', from_name: '', subject: '  ', message: '' })).toEqual({
      from_email: 'Ingresa tu correo',
      from_name: 'Ingresa tu nombre',
      subject: 'Ingresa un tema',
      message: 'Escribe un mensaje',
    })
  })

  it('rechaza correos con formato inválido', () => {
    expect(validarContacto({ ...valido, from_email: 'persona@correo' })).toEqual({
      from_email: 'El correo no es válido',
    })
    expect(validarContacto({ ...valido, from_email: 'persona correo.cl' })).toEqual({
      from_email: 'El correo no es válido',
    })
  })

  it('acepta correos con espacios alrededor', () => {
    expect(validarContacto({ ...valido, from_email: '  persona@correo.cl ' })).toEqual({})
  })
})
