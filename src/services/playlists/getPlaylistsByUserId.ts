import { prisma } from '@/src/shared/lib/prisma'

export const getPlaylistsByUserId = async (userId: string) => {
  return prisma.playlist.findMany({
    where: { userId },
    orderBy: { updatedAt: 'desc' },
    include: { _count: { select: { tracks: true } } },
  })
}