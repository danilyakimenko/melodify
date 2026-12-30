'use server'

import { Artist } from '@prisma/client'
import { prisma } from '@/src/shared/lib/prisma'

export const getArtistById = async (id: string): Promise<Artist | null> => {
  return prisma.artist.findUnique({
    where: { id }
  })
}