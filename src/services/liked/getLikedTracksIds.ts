'use server'

import { prisma } from '@/src/shared/lib/prisma'

export const getLikedTracksIds = async (userId: string) => {
  const likedTracks = await prisma.likedTrack.findMany({
    where: { userId },
    select: { trackId: true },
  })

  return new Set(likedTracks.map(lt => lt.trackId))
}
