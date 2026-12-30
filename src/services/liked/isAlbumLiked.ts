'use server'

import { prisma } from '@/src/shared/lib/prisma'

export const isAlbumLiked = async (userId: string, albumId: string): Promise<boolean> => {
  const liked = await prisma.likedAlbum.findUnique({
    where: { userId_albumId: { userId, albumId } },
    select: { id: true },
  })
  return Boolean(liked)
}