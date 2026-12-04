
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ListaEquipamentos from './ListaEquipamentos'

const equipamentos = [
  { _id: '674a1b2c3d4e5f60718293a4', nome: 'Cadeira de rodas', categoria: 'Mobilidade', preco: 20 },
  { _id: '674a1b2c3d4e5f60718293a5', nome: 'Muletas', categoria: 'Mobilidade', preco: 10 },
]

describe('ListaEquipamentos', () => {
  it('deve mostrar os equipamentos na tela', () => {
    render(
      <ListaEquipamentos
        equipamentos={equipamentos}
        onEditar={() => {}}
        onExcluir={() => {}}
      />
    )

    expect(screen.getByRole('heading', { name: 'Cadeira de rodas' })).toBeInTheDocument()
    expect(screen.getAllByText('Mobilidade')).toHaveLength(2)
    expect(screen.getByText('R$ 20')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Muletas' })).toBeInTheDocument()
    expect(screen.getByText('R$ 10')).toBeInTheDocument()
  })

  it('deve chamar as funções ao clicar nos botões', () => {
    const onEditar = vi.fn()
    const onExcluir = vi.fn()

    render(
      <ListaEquipamentos
        equipamentos={equipamentos}
        onEditar={onEditar}
        onExcluir={onExcluir}
      />
    )

    fireEvent.click(screen.getAllByText('Editar')[0])
    fireEvent.click(screen.getAllByText('Excluir')[0])

    expect(onEditar).toHaveBeenCalledWith(equipamentos[0])
    expect(onExcluir).toHaveBeenCalledWith('674a1b2c3d4e5f60718293a4')
  })
})
