import { prisma } from '@/src/shared/lib/prisma'
import { Track } from '@prisma/client'

export const getLikedTracks = async (userId: string): Promise<Track[]> => {
  const likedTracks = await prisma.likedTrack.findMany({
    where: { userId },
    include: { track: true},
    orderBy: { createdAt: 'desc' }
  })

  return likedTracks.map(item => item.track)
}