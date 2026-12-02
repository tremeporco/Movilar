import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const filtroAtivo = {
  OR: [
    { deletedAt: null },
    { deletedAt: { isSet: false } }
  ]
}

export const equipamentosModel = {
async findAll(page, limit, q, sort, order) {
  const skip = (page - 1) * limit
  const where = {
    AND: [
      filtroAtivo,
      ...(q ? [{
        OR: [
          { nome: { contains: q, mode: 'insensitive' } },
          { categoria: { contains: q, mode: 'insensitive' } }
        ]
      }] : [])
    ]
  }

  const [equipamentos, total] = await Promise.all([
    prisma.equipamento.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sort]: order }
    }),
    prisma.equipamento.count({ where })
  ])

  return {
    data: equipamentos,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  }
},

  async findById(id) {
    return prisma.equipamento.findFirst({
      where: { id, ...filtroAtivo }
    })
  },

  async create(data) {
    return prisma.equipamento.create({
      data: { ...data, deletedAt: null }
    })
  },

  async delete(id) {
    const equipamento = await prisma.equipamento.findFirst({
      where: { id, ...filtroAtivo }
    })

    if (!equipamento) return null

    return prisma.equipamento.update({
      where: { id },
      data: { deletedAt: new Date() }
    })
  },

  async update(id, data) {
    const equipamento = await prisma.equipamento.findFirst({
      where: { id, ...filtroAtivo }
    })

    if (!equipamento) return null

    return prisma.equipamento.update({
      where: { id },
      data
    })
  },

  async patch(id, data) {
    const equipamento = await prisma.equipamento.findFirst({
      where: { id, ...filtroAtivo }
    })

    if (!equipamento) return null

    return prisma.equipamento.update({
      where: { id },
      data
    })
  }
}