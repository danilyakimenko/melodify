'use server'

import { prisma } from '@/src/shared/lib/prisma'

export const getPlaylistById = async (id: string) => {
  return prisma.playlist.findUnique({
    where: { id },
    include: {
      tracks: {
        orderBy: { order: 'asc' },
        include: {
          track: {
            include: { artist: true, album: { select: { title: true } } },
          },
        },
      },
      user: { select: { id: true, name: true, image: true } },
    },
  })
}