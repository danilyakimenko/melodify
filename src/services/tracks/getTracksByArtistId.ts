import { Track } from '@prisma/client'
import { prisma } from '@/src/shared/lib/prisma'

export const getTracksByArtistId = async (artistId: string): Promise<Track[]> => {
  return prisma.track.findMany({
    where: { artistId }
  })
}