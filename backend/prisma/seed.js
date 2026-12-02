import 'dotenv/config'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const equipamentos = [
  { nome: 'Cadeira de rodas manual', categoria: 'Mobilidade', preco: 25 },
  { nome: 'Cadeira de rodas motorizada', categoria: 'Mobilidade', preco: 80 },
  { nome: 'Muletas axilares', categoria: 'Mobilidade', preco: 12 },
  { nome: 'Muletas canadenses', categoria: 'Mobilidade', preco: 15 },
  { nome: 'Andador articulado', categoria: 'Mobilidade', preco: 18 },
  { nome: 'Andador com rodas', categoria: 'Mobilidade', preco: 22 },
  { nome: 'Cadeira de banho', categoria: 'Higiene', preco: 20 },
  { nome: 'Cama hospitalar manual', categoria: 'Conforto', preco: 65 },
  { nome: 'Colchão pneumático', categoria: 'Conforto', preco: 35 },
  { nome: 'Nebulizador', categoria: 'Respiratório', preco: 16 }
]

async function main() {
  for (const equipamento of equipamentos) {
    const existente = await prisma.equipamento.findFirst({
      where: {
        nome: equipamento.nome,
        categoria: equipamento.categoria,
        OR: [
          { deletedAt: null },
          { deletedAt: { isSet: false } }
        ]
      }
    })

    if (!existente) {
      await prisma.equipamento.create({ data: equipamento })
    }
  }

  console.log('Seed de equipamentos executado com sucesso!')
}

main()
  .catch(err => {
    console.error(err)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())