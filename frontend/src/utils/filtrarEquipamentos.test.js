
import { describe, it, expect } from 'vitest'
import { filtrarEquipamentos } from './filtrarEquipamentos'

const equipamentos = [
  { _id: '674a1b2c3d4e5f60718293a4', nome: 'Cadeira de rodas' },
  { _id: '674a1b2c3d4e5f60718293a5', nome: 'Muletas' },
  { _id: '674a1b2c3d4e5f60718293a6', nome: 'Cadeira de banho' },
]

describe('filtrarEquipamentos', () => {
  it('deve encontrar equipamentos pelo nome', () => {
    const resultado = filtrarEquipamentos(equipamentos, 'cadeira')

    expect(resultado).toHaveLength(2)
  })

  it('deve retornar todos quando a busca estiver vazia', () => {
    const resultado = filtrarEquipamentos(equipamentos, '')

    expect(resultado).toHaveLength(3)
  })

  it('deve retornar uma lista vazia quando não encontrar resultados', () => {
    const resultado = filtrarEquipamentos(equipamentos, 'andador')

    expect(resultado).toHaveLength(0)
  })
})
