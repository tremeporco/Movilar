
function ListaEquipamentos({ equipamentos, onEditar, onExcluir }) {
  return (
    <ul className="lista-equipamentos">
      {equipamentos.map(e => (
        <li className="equipamento" key={e._id}>
          <div className="dados-equipamento">
            <h3 className="nome-equipamento">{e.nome}</h3>
            <p className="categoria-equipamento">{e.categoria}</p>
            <p className="preco-equipamento">R$ {e.preco}</p>
          </div>

          <div className="acoes-equipamento">
            <button className="botao botao-secundario" type="button" onClick={() => onEditar(e)}>
              Editar
            </button>
            <button className="botao botao-excluir" type="button" onClick={() => onExcluir(e._id)}>
              Excluir
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default ListaEquipamentos
