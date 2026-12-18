import { Track } from '@prisma/client'
import { prisma } from '@/src/shared/lib/prisma'

export const getTrackById = async (id: string): Promise<Track | null> => {
  return prisma.track.findUnique({
    where: { id }
  })
}