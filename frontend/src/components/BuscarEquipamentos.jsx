
import { useEffect, useRef, useState } from 'react'
import CadastrarEquipamentos from './CadastrarEquipamentos'
import ListaEquipamentos from './ListaEquipamentos'
import EditarEquipamento from './EditarEquipamento'
import { apiGet, apiDelete } from '../api' 
import { filtrarEquipamentos } from '../utils/filtrarEquipamentos'

export default function BuscarEquipamentos() {
  const [equipamentos, setEquipamentos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
const [editando, setEditando] = useState(null)  
const [busca, setBusca] = useState('')
const [filtro, setFiltro] = useState('')
const [excluindoId, setExcluindoId] = useState(null)
const exclusaoEmAndamento = useRef(false)

  useEffect(() => {
    const controle = new AbortController()  // cria um controle
    const signal = controle.signal          // o signal vigia a requisição

    async function buscar() {
      try {
        setCarregando(true)
        setErro(null)
const resposta = await apiGet('/equipamentos?page=1&limit=100', { signal })
setEquipamentos(resposta.data)

      } catch (e) {
        if (e.name !== 'AbortError') {
          // Ignora AbortError: é quando nós mesmos cancelamos
          setErro(e.message)
        }
      } finally {
        setCarregando(false)
      }
    }

    buscar()

    // Cleanup: ao desmontar, cancela a requisição em andamento
    return () => controle.abort()
  }, [])

  // Adiciona o equipamento criado à lista sem fazer outro GET
  function adicionarEquipamento(novoEquipamento) {
    setEquipamentos(prev => [...prev, novoEquipamento])
  }

  // Exclui o equipamento pelo id
  async function excluirEquipamento(id) {
    if (exclusaoEmAndamento.current) return

    exclusaoEmAndamento.current = true
    setExcluindoId(id)

    try {
      await apiDelete(`/equipamentos/${id}`)

      // Remove o equipamento da lista usando filter
      setEquipamentos(prev => prev.filter(e => e._id !== id))
    } catch (e) {
      setErro(e.message)
    } finally {
      exclusaoEmAndamento.current = false
      setExcluindoId(null)
    }
  }

  // Prepara o equipamento para edição
 function editarEquipamento(equipamento) {
  setEditando(equipamento)
}

  if (carregando) return <p className="carregando">Carregando catálogo...</p>
  if (erro) return <p className="erro-pagina" role="alert">Erro: {erro}</p>

const equipamentosFiltrados = filtrarEquipamentos(equipamentos, filtro)
 return (
    <div className="layout">
      <aside className="lateral">
        <CadastrarEquipamentos onCriado={adicionarEquipamento} />

        <section className="painel painel-busca" aria-labelledby="search-title">
          <h2 id="search-title">Buscar equipamento</h2>
          <label className="campo" htmlFor="equipment-search">
            Nome do equipamento
          </label>
          <div className="controles-busca">
            <input
              id="equipment-search"
              type="text"
              placeholder="Ex.: cadeira de rodas"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
            <button className="botao botao-principal" type="button" onClick={() => setFiltro(busca)}>
              Buscar
            </button>
            <button className="botao botao-secundario" type="button" onClick={() => {
              setBusca('')
              setFiltro('')
            }}>
              Limpar
            </button>
          </div>
        </section>
      </aside>

      <section className="resultados" aria-labelledby="equipment-list-title">
        <div className="titulo-resultados">
          <h2 id="equipment-list-title">Equipamentos disponíveis</h2>
        </div>

        {editando && (
          <EditarEquipamento
            equipamento={editando}
            onSalvar={(equipamentoAtualizado) => {
              setEquipamentos(prev => prev.map(e =>
                e._id === equipamentoAtualizado._id ? equipamentoAtualizado : e
              ))
              setEditando(null)
            }}
            onCancelar={() => setEditando(null)}
          />
        )}

        {equipamentosFiltrados.length === 0 ? (
          <p className="vazio">Nenhum equipamento encontrado.</p>
        ) : (
          <ListaEquipamentos
            equipamentos={equipamentosFiltrados}
            onEditar={editarEquipamento}
            onExcluir={excluirEquipamento}
            excluindoId={excluindoId}
          />
        )}
      </section>
    </div>
)
}

