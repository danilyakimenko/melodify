'use server'

import { prisma } from '@/src/shared/lib/prisma'

export const isArtistLiked = async (userId: string, artistId: string): Promise<boolean> => {
  const liked = await prisma.likedArtist.findUnique({
    where: { userId_artistId: { userId, artistId } },
    select: { id: true },
  })
  return Boolean(liked)
}