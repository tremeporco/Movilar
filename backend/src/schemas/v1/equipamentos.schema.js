import { z } from 'zod'

export const equipamentoSchema = z.object({
  nome: z.string().min(3, 'Nome muito curto'),
  categoria: z.string().min(3, 'Categoria muito curta'),
  preco: z.number().positive('O preço deve ser maior que zero')
})

export const equipamentoPatchSchema = equipamentoSchema.partial().refine(
  data => Object.keys(data).length > 0,
  'Envie pelo menos um campo para atualizar'
)