'use server'

import { prisma } from '@/src/shared/lib/prisma'

export const getTracksFromPlaylist = async (playlistId: string) => {
  const playlistTracks = await prisma.playlistTrack.findMany({
    where: { playlistId },
    orderBy: { order: 'asc' },
    include: {
      track: {
        include: {
          album: true,
          artist: true,
        },
      },
    },
  })

  return playlistTracks.map((pt) => pt.track)
}