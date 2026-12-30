'use server'

import { Artist } from '@prisma/client'
import { prisma } from '@/src/shared/lib/prisma'
import { cache } from 'react'

export const getArtists = cache(async (): Promise<Artist[]> => {
  return prisma.artist.findMany({
    orderBy: { createdAt: 'desc'}
  })
})