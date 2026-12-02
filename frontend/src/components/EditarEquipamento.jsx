import { useState } from 'react'
import { apiPut } from '../api'
import { validarEquipamento } from '../utils/validarEquipamento'

function EditarEquipamento({ equipamento, onSalvar, onCancelar }) {
  const [nome, setNome] = useState(equipamento.nome)
  const [categoria, setCategoria] = useState(equipamento.categoria)
  const [preco, setPreco] = useState(String(equipamento.preco))

async function enviar(e) {
  e.preventDefault()

  try {
    validarEquipamento(nome, categoria, preco)
    const data = await apiPut(`/equipamentos/${equipamento._id}`, {
      nome,
      categoria,
      preco: Number(preco)
    })
    onSalvar(data)
  } catch (e) {
    alert(e.message)
  }
}

  return (
    <form onSubmit={enviar}>
      <label>
        Nome
        <input value={nome} onChange={e => setNome(e.target.value)} />
      </label>
      <label>
        Categoria
        <input value={categoria} onChange={e => setCategoria(e.target.value)} />
      </label>
      <label>
        Preço
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={preco}
          onChange={e => setPreco(e.target.value)}
        />
      </label>
      <button type="submit">Salvar</button>
      <button type="button" onClick={onCancelar}>Cancelar</button>
    </form>
  )
}

export default EditarEquipamento
