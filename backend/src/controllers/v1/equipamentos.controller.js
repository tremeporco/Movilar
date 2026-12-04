// src/controllers/v1/equipamentos.controller.js

// Coordena: recebe a requisição, chama o model e monta a resposta HTTP.
import { equipamentosService } from '../../services/v1/equipamentos.service.js'
import { equipamentoDTO } from '../../dtos/v1/equipamento.dto.js'

export async function listEquipamentos(req, res, next) {
  try {
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10))
    const q = req.query.q || ''

    const sortPermitidos = ['nome', 'categoria', 'preco', 'createdAt']
    const sortQuery = req.query.sort || 'nome'
    const order = sortQuery.startsWith('-') ? 'desc' : 'asc'
    const campoSort = sortQuery.replace('-', '')

    const sort = sortPermitidos.includes(campoSort)
      ? campoSort
      : 'nome'

    const resultado = await equipamentosService.listEquipamentos(
      page,
      limit,
      q,
      sort,
      order
    )

    res.json({
      data: resultado.data.map(equipamentoDTO),
      meta: resultado.meta
    })
  } catch (err) {
    next(err)
  }
}

export async function getEquipamento(req, res, next) {
  try {
    const equipamento = await equipamentosService.getEquipamento(req.params.id)

    if (!equipamento) {
      const error = new Error('Equipamento não encontrado')
      error.status = 404
      error.type = 'NOT_FOUND'
      throw error
    }

    res.json(equipamentoDTO(equipamento))
  } catch (err) {
    next(err)
  }
}

export async function createEquipamento(req, res, next) {
  try {
    const equipamento = await equipamentosService.createEquipamento(req.body)
    res.status(201).json(equipamentoDTO(equipamento))
  } catch (err) {
    next(err)
  }
}

export async function updateEquipamento(req, res, next) {
  try {
    const equipamento = await equipamentosService.updateEquipamento(req.params.id, req.body)
    res.json(equipamentoDTO(equipamento))
  } catch (err) {
    next(err)
  }
}

export async function patchEquipamento(req, res, next) {
  try {
    const equipamento = await equipamentosService.patchEquipamento(req.params.id, req.body)
    res.json(equipamentoDTO(equipamento))
  } catch (err) {
    next(err)
  }
}

export async function deleteEquipamento(req, res, next) {
  try {
    await equipamentosService.deleteEquipamento(req.params.id)
    res.sendStatus(204)
  } catch (err) {
    next(err)
  }
}