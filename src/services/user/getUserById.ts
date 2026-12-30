'use server'


import { prisma } from '@/src/shared/lib/prisma'

export const getUserById = async (id: string) => {
  return await prisma.user.findUnique({
    where: { id }
  })
}