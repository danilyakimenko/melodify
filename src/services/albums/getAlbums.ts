import { Album } from '@prisma/client'
import { prisma } from '@/src/shared/lib/prisma'

export const getAlbums = async (): Promise<Album[]> => {
  return prisma.album.findMany({
    orderBy: { createdAt: 'desc'}
  })
}