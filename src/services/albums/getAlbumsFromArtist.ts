'use server'

import { prisma } from '@/src/shared/lib/prisma'
import { cache } from 'react'

export const getAlbumsFromArtist = cache(async (artistId: string) => {
  return prisma.album.findMany({
    include: { artist: true },
    where: { id: artistId },
    orderBy: { createdAt: 'desc'}
  })
})