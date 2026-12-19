import { Prisma } from '@prisma/client'

export type TrackWithArtist = Prisma.TrackGetPayload<{ 
  include: { artist: true }
}>

export type TrackWithAlbum = Prisma.TrackGetPayload<{
  include: { album: true }
}>

export type TrackWithArtistAndAlbum = Prisma.TrackGetPayload<{
  include: {
    artist: {
      select: {
        name: true
      }
    };
    album: true
  }
}>