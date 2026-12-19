import { prisma } from '@/src/shared/lib/prisma'
import { TrackWithArtist } from '@/src/services/tracks/types'

export const getTracks = async (): Promise<TrackWithArtist[]> => {
  return prisma.track.findMany({
    include: { artist: true },
    orderBy: { createdAt: 'desc' },
  })
}