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
    <form className="painel formulario-equipamento formulario-edicao" onSubmit={enviar}>
      <div className="titulo-painel">
        <h2>Editar equipamento</h2>
      </div>
      <div className="campos">
      <label className="campo">
        Nome
        <input value={nome} onChange={e => setNome(e.target.value)} />
      </label>
      <label className="campo">
        Categoria
        <input value={categoria} onChange={e => setCategoria(e.target.value)} />
      </label>
      <label className="campo">
        Preço
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={preco}
          onChange={e => setPreco(e.target.value)}
        />
      </label>
      </div>
      <div className="acoes-formulario">
        <button className="botao botao-principal" type="submit">Salvar</button>
        <button className="botao botao-secundario" type="button" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  )
}

export default EditarEquipamento
