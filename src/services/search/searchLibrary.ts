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
  playlists: {
    id: string
    title: string
    image: string | null
    authorId: string
    author: { name: string }
    tracksCount: number
  }[]
}

export const searchLibrary = async (query: string): Promise<LibrarySearchResult> => {
  const q = query.trim()
  if (!q) return { albums: [], artists: [], playlists: [] }

  const [albums, artists, playlists] = await Promise.all([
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
        artist: { select: { name: true } },
      },
      take: 20,
    }),
    prisma.artist.findMany({
      where: {
        OR: [{ name: { contains: q, mode: 'insensitive' } }],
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
    prisma.playlist.findMany({
      where: {
        OR: [
          { title: { contains: q, mode: 'insensitive' } },
          { description: { contains: q, mode: 'insensitive' } },
          { user: { name: { contains: q, mode: 'insensitive' } } },
        ],
        // isPublic: true, // если нужно только публичные
      },
      select: {
        id: true,
        title: true,
        coverImage: true,
        userId: true,
        user: { select: { name: true } },
        _count: { select: { tracks: true } },
        // при желании — обложка первого трека:
        tracks: {
          orderBy: { order: 'asc' },
          take: 1,
          select: { track: { select: { image: true } } },
        },
      },
      orderBy: { updatedAt: 'desc' },
      take: 20,
    }),
  ])

  return {
    albums,
    artists,
    playlists: playlists.map((p) => ({
      id: p.id,
      title: p.title,
      image: p.coverImage ?? p.tracks[0]?.track.image ?? null,
      authorId: p.userId,
      author: { name: p.user.name ?? 'Пользователь' },
      tracksCount: p._count.tracks,
    })),
  }
}