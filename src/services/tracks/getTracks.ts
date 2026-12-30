'use server'

import { prisma } from '@/src/shared/lib/prisma'
import { TrackWithArtist } from '@/src/services/tracks/types'
import { cache } from 'react'

export const getTracks = cache(async (): Promise<TrackWithArtist[]> => {
  return prisma.track.findMany({
    include: { artist: true },
    orderBy: { createdAt: 'desc' },
  })
})