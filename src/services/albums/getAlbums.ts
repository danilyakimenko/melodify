'use server'

import { prisma } from '@/src/shared/lib/prisma'
import { cache } from 'react'

export const getAlbums = cache(async () => {
  return prisma.album.findMany({
    include: { artist: true },
    orderBy: { createdAt: 'desc'}
  })
})