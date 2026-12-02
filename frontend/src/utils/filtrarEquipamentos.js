export function filtrarEquipamentos(equipamentos, busca) {
  return equipamentos.filter(e =>
    e.nome.toLowerCase().includes(busca.toLowerCase())
  )
}