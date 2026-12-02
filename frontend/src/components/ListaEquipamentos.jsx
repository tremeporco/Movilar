
function ListaEquipamentos({ equipamentos, onEditar, onExcluir }) {
  return (
    <ul>
      {equipamentos.map(e => (
        <li key={e._id}>
          {e.nome} ({e.categoria}) - R$ {e.preco}

          <button onClick={() => onEditar(e)}>
            Editar
          </button>

          <button onClick={() => onExcluir(e._id)}>
            Excluir
          </button>
        </li>
      ))}
    </ul>
  )
}

export default ListaEquipamentos
