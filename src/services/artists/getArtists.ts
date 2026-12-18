import { Artist } from '@prisma/client'
import { prisma } from '@/src/shared/lib/prisma'

export const getArtists = async (): Promise<Artist[]> => {
  return prisma.artist.findMany({
    orderBy: { createdAt: 'desc'}
  })
}