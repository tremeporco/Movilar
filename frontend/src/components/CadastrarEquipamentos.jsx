
import { useState } from 'react'
import { apiPost } from '../api'
import { validarEquipamento } from '../utils/validarEquipamento'
function CadastrarEquipamentos({ onCriado }) {
  const [nome, setNome] = useState('')
  const [categoria, setCategoria] = useState('')
  const [preco, setPreco] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState(null)
  const [criado, setCriado] = useState(null)  // recurso recém-criado

  async function enviar(e) {
    e.preventDefault()  // impede o reload da página
    setEnviando(true)
    setErro(null)
    setCriado(null)

    try {
      validarEquipamento(nome, categoria, preco)
      const data = await apiPost('/equipamentos', {
        nome,
        categoria,
        preco: Number(preco)
      })
      onCriado(data) 
      setCriado(data)        // mostra o recurso criado
      setNome('')            // limpa o formulario
      setCategoria('')
      setPreco('')
    } catch (e) {
      setErro(e.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className="painel formulario-equipamento" onSubmit={enviar}>
      <div className="titulo-painel">
        <h2>Novo equipamento</h2>
        <p>Preencha os dados para adicionar um item ao catálogo.</p>
      </div>

      <div className="campos">
        <label className="campo">
          Nome
          <input
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Nome do equipamento"
          />
        </label>
        <label className="campo">
          Categoria
          <input
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            placeholder="Categoria"
          />
        </label>
        <label className="campo">
          Preço da diária
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            placeholder="Preço da diária"
          />
        </label>
      </div>

      <button className="botao botao-principal enviar" type="submit" disabled={enviando}>
        Cadastrar
      </button>
      {enviando && <p className="mensagem">Enviando...</p>}
      {erro && <p className="mensagem mensagem-erro" role="alert">Erro: {erro}</p>}
      {criado && (
        <p className="mensagem mensagem-sucesso" role="status">
          Equipamento cadastrado: {criado.nome}.
        </p>
      )}
    </form>
  )
}

export default CadastrarEquipamentos
