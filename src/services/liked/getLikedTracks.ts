'use server'

import { prisma } from '@/src/shared/lib/prisma'
import { TrackWithArtist } from '@/src/services/tracks/types'

export const getLikedTracks = async (userId: string): Promise<TrackWithArtist[]> => {
  const likedTracks = await prisma.likedTrack.findMany({
    where: { userId },
    include: {
      track: {
        include: {
          artist: true,
          album: {
            select: {
              title: true,
            }
          }
        },
      },
    },
    orderBy: { createdAt: 'desc' }
  })

  return likedTracks.map(item => item.track)
}