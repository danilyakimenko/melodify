'use server'

import { prisma } from '@/src/shared/lib/prisma'


export const getTracksFromAlbum = async (albumId: string) => {
  return prisma.track.findMany({
    where: { albumId },
    include: { album: true, artist: true }
  })
}