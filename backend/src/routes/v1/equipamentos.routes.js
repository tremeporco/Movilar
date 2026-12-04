// src/routes/v1/equipamentos.routes.js
import { validaId } from '../../middlewares/validaId.js'
import { Router } from 'express'
import { equipamentoSchema, equipamentoPatchSchema } from '../../schemas/v1/equipamentos.schema.js'
import { listEquipamentos, getEquipamento, createEquipamento, updateEquipamento, deleteEquipamento, patchEquipamento } 
from '../../controllers/v1/equipamentos.controller.js'

const router = Router()
import { valida } from '../../middlewares/valida.js'

router.get('/', listEquipamentos)
router.get('/:id', validaId, getEquipamento)
router.post('/', valida(equipamentoSchema), createEquipamento)
router.put('/:id', validaId, valida(equipamentoSchema), updateEquipamento)
router.patch('/:id', validaId, valida(equipamentoPatchSchema), patchEquipamento)
router.delete('/:id', validaId, deleteEquipamento)

export default router