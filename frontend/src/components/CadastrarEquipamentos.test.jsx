import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import CadastrarEquipamentos from './CadastrarEquipamentos'
import { apiPost } from '../api'

vi.mock('../api', () => ({
  apiPost: vi.fn()
}))

describe('CadastrarEquipamentos', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('envia o equipamento para a API e atualiza a lista pelo callback', async () => {
    const equipamento = {
      _id: '674a1b2c3d4e5f60718293a4',
      nome: 'Cadeira de rodas',
      categoria: 'Mobilidade',
      preco: 20
    }
    const onCriado = vi.fn()
    apiPost.mockResolvedValue(equipamento)

    render(<CadastrarEquipamentos onCriado={onCriado} />)

    fireEvent.change(screen.getByPlaceholderText('Nome do equipamento'), {
      target: { value: 'Cadeira de rodas' }
    })
    fireEvent.change(screen.getByPlaceholderText('Categoria'), {
      target: { value: 'Mobilidade' }
    })
    fireEvent.change(screen.getByPlaceholderText('Preço da diária'), {
      target: { value: '20' }
    })
    fireEvent.click(screen.getByRole('button', { name: 'Cadastrar' }))

    await waitFor(() => {
      expect(apiPost).toHaveBeenCalledWith('/equipamentos', {
        nome: 'Cadeira de rodas',
        categoria: 'Mobilidade',
        preco: 20
      })
    })
    expect(onCriado).toHaveBeenCalledWith(equipamento)
  })
})
