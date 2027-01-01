'use server'

import { prisma } from '@/src/shared/lib/prisma'

export const getLikedTracksFromArtist = async (userId: string, artistId: string) => {
  const likedTracks = await prisma.likedTrack.findMany({
    where: {
      userId,
      track: {
        artistId,
      },
    },
    include: {
      track: {
        include: {
          artist: true,
          album: {
            select: { title: true },
          },
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  })

  return likedTracks.map((item) => item.track)
}