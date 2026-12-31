import { Prisma } from '@prisma/client'

export type TrackWithArtist = Prisma.TrackGetPayload<{ 
  include: { artist: true }
}>