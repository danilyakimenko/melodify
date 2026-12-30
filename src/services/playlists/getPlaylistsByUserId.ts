'use server'

import { prisma } from '@/src/shared/lib/prisma'

export const getPlaylistsByUserId = async (userId: string) => {
  const [playlists, likedCount, user] = await Promise.all([
    prisma.playlist.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
      select: {
        id: true,
        title: true,
        coverImage: true,
        userId: true,
        user: { select: { name: true } },
        _count: { select: { tracks: true } },
      },
    }),
    prisma.likedTrack.count({ where: { userId } }),
    prisma.user.findUnique({
      where: { id: userId },
      select: { name: true },
    }),
  ])

  const userName = user?.name ?? 'Пользователь'

  return [
    {
      id: 'liked',
      title: 'Любимые треки',
      image: null,
      authorId: userId,
      author: { name: userName },
      tracksCount: likedCount,
      isLikedSongs: true,
    },
    ...playlists.map((p) => ({
      id: p.id,
      title: p.title,
      image: p.coverImage ?? null,
      authorId: p.userId,
      author: { name: p.user?.name ?? 'Пользователь' },
      tracksCount: p._count?.tracks ?? 0,
      isLikedSongs: false,
    })),
  ]
}