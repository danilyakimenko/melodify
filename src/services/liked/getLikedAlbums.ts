'use server'

import { prisma } from '@/src/shared/lib/prisma'

export const getLikedAlbums = async (userId: string) => {
  const liked = await prisma.likedAlbum.findMany({
    where: { userId },
    include: {
      album: {
        include: { artist: { select: { name: true } } },
      },
    },
    orderBy: { createdAt: 'desc' },
  })
  return liked.map(l => l.album)
}