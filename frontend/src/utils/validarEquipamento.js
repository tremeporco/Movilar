
export function validarEquipamento(nome, categoria, preco) {
  if (!nome.trim() || !categoria.trim() || !preco.trim()) {
    throw new Error('Preencha todos os campos.')
  }

  if (nome.trim().length < 3) {
    throw new Error('Nome muito curto.')
  }

  if (categoria.trim().length < 3) {
    throw new Error('Categoria muito curta.')
  }

  const precoNumerico = Number(preco)
  if (!Number.isFinite(precoNumerico) || precoNumerico <= 0) {
    throw new Error('O preço deve ser maior que zero.')
  }

  return true
}
