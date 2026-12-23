'use server'

import { prisma } from '@/src/shared/lib/prisma'
import {  TrackWithArtistAndAlbum } from '@/src/services/tracks/types'

export const getTracksFromAlbum = async (albumId: string): Promise<TrackWithArtistAndAlbum[]> => {
  return prisma.track.findMany({
    where: { albumId },
    include: { album: true, artist: true }
  })
}