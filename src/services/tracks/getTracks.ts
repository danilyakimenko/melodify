import { Track } from '@prisma/client'
import { prisma } from '@/src/shared/lib/prisma'

export const getTracks = async (): Promise<Track[]> => {
  return prisma.track.findMany({
    include: { artist: true },
    orderBy: { createdAt: 'desc' },
  })
}