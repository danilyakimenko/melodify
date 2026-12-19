'use server'

import { prisma } from '@/src/shared/lib/prisma'

export type SearchResult = {
  tracks: {
    id: string
    title: string
    image: string | null
    artist: { name: string }
  }[]
  albums: {
    id: string
    title: string
    image: string | null
    artist: { name: string }
  }[]
  artists: {
    id: string
    name: string
    image: string | null
  }[]
}

export const searchAll = async (query: string): Promise<SearchResult> => {
  const value = query.trim()
  if (!value) return { tracks: [], albums: [], artists: [] }

  const [tracks, albums, artists] = await Promise.all([
    prisma.track.findMany({
      where: {
        OR: [
          { title: { contains: value, mode: 'insensitive' } },
          { artist: { name: { contains: value, mode: 'insensitive' } } },
        ],
      },
      select: {
        id: true,
        title: true,
        image: true,
        artist: { select: { name: true } },
      },
      take: 5,
    }),
    prisma.album.findMany({
      where: {
        OR: [
          { title: { contains: value, mode: 'insensitive' } },
          { artist: { name: { contains: value, mode: 'insensitive' } } },
        ],
      },
      select: {
        id: true,
        title: true,
        image: true,
        artist: { select: { name: true } },
      },
      take: 5,
    }),
    prisma.artist.findMany({
      where: {
        name: { contains: value, mode: 'insensitive' },
      },
      select: {
        id: true,
        name: true,
        image: true,
      },
      take: 5,
    }),
  ])

  return { tracks, albums, artists }
}