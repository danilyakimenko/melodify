import { Prisma } from '@prisma/client'

export type AlbumWithArtist = Prisma.AlbumGetPayload<{
  include: {
    artist: { select: { name: true } };
  };
}>