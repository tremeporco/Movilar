import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import BuscarEquipamentos from './BuscarEquipamentos'
import { apiDelete, apiGet } from '../api'

vi.mock('../api', () => ({
  apiGet: vi.fn(),
  apiPost: vi.fn(),
  apiPut: vi.fn(),
  apiDelete: vi.fn()
}))

const equipamento = {
  _id: '674a1b2c3d4e5f60718293a4',
  nome: 'Cadeira de rodas',
  categoria: 'Mobilidade',
  preco: 20
}

describe('BuscarEquipamentos', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    apiGet.mockResolvedValue({ data: [equipamento], meta: {} })
  })

  it('impede cliques repetidos durante a exclusão', async () => {
    let concluirExclusao
    apiDelete.mockImplementation(() => new Promise(resolve => {
      concluirExclusao = resolve
    }))

    render(<BuscarEquipamentos />)

    fireEvent.click(await screen.findByRole('button', { name: 'Excluir' }))

    const botaoExcluindo = await screen.findByRole('button', { name: 'Excluindo...' })
    expect(botaoExcluindo).toBeDisabled()
    expect(apiDelete).toHaveBeenCalledTimes(1)

    fireEvent.click(botaoExcluindo)
    expect(apiDelete).toHaveBeenCalledTimes(1)

    concluirExclusao()
    await waitFor(() => {
      expect(screen.queryByRole('heading', { name: equipamento.nome })).not.toBeInTheDocument()
    })
  })
})
