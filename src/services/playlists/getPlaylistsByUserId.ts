'use server'

import { prisma } from '@/src/shared/lib/prisma'

export const getPlaylistsByUserId = async (userId: string) => {
  return prisma.playlist.findMany({
    where: { userId },
    orderBy: { updatedAt: 'desc' },
    select: {
      id: true,
      title: true,
      coverImage: true,
      userId: true,
      user: { select: { name: true } },
      _count: { select: { tracks: true } },
    },
  })
}