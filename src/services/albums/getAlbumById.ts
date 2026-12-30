'use server'

import { prisma } from '@/src/shared/lib/prisma'
import { AlbumWithArtist } from '@/src/services/albums/types'

export const getAlbumById = async (id: string): Promise<AlbumWithArtist | null> => {
  return prisma.album.findUnique({
    where: { id },
    include: {
      artist: { select: { name: true } },
    },
  })
}