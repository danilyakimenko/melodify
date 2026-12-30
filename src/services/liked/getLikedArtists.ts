'use server'

import { prisma } from '@/src/shared/lib/prisma'

export const getLikedArtists = async (userId: string) => {
  const liked = await prisma.likedArtist.findMany({
    where: { userId },
    include: { artist: true },
    orderBy: { createdAt: 'desc' },
  })
  return liked.map(l => l.artist)
}