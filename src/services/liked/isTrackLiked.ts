'use server'

import { prisma } from '@/src/shared/lib/prisma'

export const isTrackLiked = async (userId: string, trackId: string): Promise<boolean> => {
  const liked = await prisma.likedTrack.findUnique({
    where: {
      userId_trackId: { userId, trackId },
    },
    select: { id: true },
  })
  return Boolean(liked)
}