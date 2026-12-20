import { prisma } from '@/src/shared/lib/prisma'

export const getAlbums = async () => {
  return prisma.album.findMany({
    include: { artist: true },
    orderBy: { createdAt: 'desc'}
  })
}