import { Track } from '@prisma/client'
import { prisma } from '@/src/shared/lib/prisma'

export const getTracksFromAlbum = async (albumId: string): Promise<Track[]> => {
  return prisma.track.findMany({
    where: { albumId }
  })
}