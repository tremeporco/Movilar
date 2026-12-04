// src/services/v1/equipamentos.service.js
// Regras de negócio: aqui mora o que o SISTEMA decide.

import { equipamentosModel } from '../../models/equipamentos.model.js'

export const equipamentosService = {
async listEquipamentos(page, limit, q, sort, order) {
  return equipamentosModel.findAll(page, limit, q, sort, order)
},

  async createEquipamento(data) {
    return equipamentosModel.create(data)
  },

  async getEquipamento(id) {
    return equipamentosModel.findById(id)
  },

  async deleteEquipamento(id) {
    const equipamento = await equipamentosModel.delete(id)

    if (!equipamento) {
    const erro = new Error('Equipamento não encontrado')
erro.status = 404
erro.type = 'NOT_FOUND'
throw erro
    }

    return equipamento
  },

  async updateEquipamento(id, data) {
    const equipamento = await equipamentosModel.update(id, data)

    if (!equipamento) {
   const erro = new Error('Equipamento não encontrado')
erro.status = 404
erro.type = 'NOT_FOUND'
throw erro
    }

    return equipamento
  },

  async patchEquipamento(id, data) {
    const equipamento = await equipamentosModel.patch(id, data)

    if (!equipamento) {
    const erro = new Error('Equipamento não encontrado')
erro.status = 404
erro.type = 'NOT_FOUND'
throw erro
    }

    return equipamento
  }
}