import { Album } from '@prisma/client'
import { prisma } from '@/src/shared/lib/prisma'

export const getAlbumById = async (id: string): Promise<Album | null> => {
  return prisma.album.findUnique({
    where: { id }
  })
}