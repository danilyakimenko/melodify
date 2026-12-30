'use server'

import { prisma } from '@/src/shared/lib/prisma'

export const getTrackById = async (id: string) => {
  return prisma.track.findUnique({
    where: { id },
    include: { artist: true }
  })
}