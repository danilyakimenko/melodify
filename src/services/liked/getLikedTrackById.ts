'use server'

import { LikedTrack } from '@prisma/client'
import { prisma } from '@/src/shared/lib/prisma'

export const getLikedTrackById = (id: string): Promise<LikedTrack | null> => {
  return prisma.likedTrack.findUnique({
    where: { id }
  })
}