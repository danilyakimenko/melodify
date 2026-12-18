import { LikedTrack } from '@prisma/client'
import { prisma } from '@/src/shared/lib/prisma'

export const getLikedTracks = async (): Promise<LikedTrack[]> => {
  return prisma.likedTrack.findMany({
    orderBy: { createdAt: 'desc' }
  })
}