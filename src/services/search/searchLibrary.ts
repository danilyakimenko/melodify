'use server'

import { prisma } from '@/src/shared/lib/prisma'

export type LibrarySearchResult = {
  albums: {
    id: string
    title: string
    image: string | null
    year: number | null
    artistId: string
    artist: { name: string }
  }[]
  artists: {
    id: string
    name: string
    image: string | null
    country: string | null
    genres: string[]
  }[]
}

export const searchLibrary = async (query: string): Promise<LibrarySearchResult> => {
  const q = query.trim()
  if (!q) return { albums: [], artists: [] }

  const [albums, artists] = await Promise.all([
    prisma.album.findMany({
      where: {
        OR: [
          { title: { contains: q, mode: 'insensitive' } },
          { artist: { name: { contains: q, mode: 'insensitive' } } },
        ],
      },
      select: {
        id: true,
        title: true,
        image: true,
        year: true,
        artistId: true,
        artist: { select: { name: true,  } },
      },
      take: 20,
    }),
    prisma.artist.findMany({
      where: {
        OR: [
          { name: { contains: q, mode: 'insensitive' } },
        ],
      },
      select: {
        id: true,
        name: true,
        image: true,
        country: true,
        genres: true,
      },
      take: 20,
    }),
  ])

  return { albums, artists }
}