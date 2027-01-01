'use server'

import { prisma } from '@/src/shared/lib/prisma'

export const getLikedAlbumsFromArtist = async (userId: string, artistId: string) => {
  const likedAlbums = await prisma.likedAlbum.findMany({
    where: {
      userId,
      album: {
        artistId,
      },
    },
    include: {
      album: {
        include: {
          artist: {
            select: { name: true },
          },
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  })

  return likedAlbums.map((item) => item.album)
}