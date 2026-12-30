'use server'

import { prisma } from '@/src/shared/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'
import { revalidatePath } from 'next/cache'

export const addTrackToPlaylist = async (playlistId: string, trackId: string) => {
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id
  if (!userId) throw new Error('Пользователь не авторизован')

  // Проверка, что плейлист принадлежит пользователю
  const playlist = await prisma.playlist.findUnique({ where: { id: playlistId } })
  if (!playlist || playlist.userId !== userId) throw new Error('Нет доступа')

  // Следующий order
  const last = await prisma.playlistTrack.findFirst({
    where: { playlistId },
    orderBy: { order: 'desc' },
  })
  const order = (last?.order ?? -1) + 1

  await prisma.playlistTrack.upsert({
    where: { playlistId_trackId: { playlistId, trackId } },
    update: {}, // уже есть — ничего
    create: { playlistId, trackId, order },
  })

  revalidatePath(`/playlist/${playlistId}`)
  revalidatePath(`/profile/${userId}`)
}