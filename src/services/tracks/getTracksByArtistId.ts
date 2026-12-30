'use server'

import { prisma } from '@/src/shared/lib/prisma'

export const getTracksByArtistId = async (artistId: string) => {
  return prisma.track.findMany({
    where: { artistId },
    include: {
      artist: true,
      album: {
        select: {
          title: true
        }
      }
    }
  })
}