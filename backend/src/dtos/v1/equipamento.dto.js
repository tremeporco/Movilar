// DTO: define quais dados do equipamento podem ser enviados ao cliente.
export function equipamentoDTO(equipamento) {
  return {
    _id: equipamento.id,
    nome: equipamento.nome,
    categoria: equipamento.categoria,
    preco: equipamento.preco
  }
}