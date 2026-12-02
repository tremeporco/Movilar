import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const usersModel = {
  async findByEmail(email) {
    return prisma.user.findUnique({
      where: { email }
    })
  }
}
