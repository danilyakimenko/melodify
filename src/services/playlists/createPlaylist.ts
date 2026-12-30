'use server'

import { prisma } from '@/src/shared/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

const createPlaylistSchema = z.object({
  title: z.string().min(1, 'Введите название').max(100),
  description: z.string().max(500).optional(),
  isPublic: z.boolean().optional(),
})

export const createPlaylist = async (data: {
  title: string
  description?: string
  isPublic?: boolean
}) => {
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id
  if (!userId) throw new Error('Пользователь не авторизован')

  const parsed = createPlaylistSchema.parse(data)

  const playlist = await prisma.playlist.create({
    data: {
      title: parsed.title,
      description: parsed.description,
      isPublic: parsed.isPublic ?? true,
      userId,
    },
  })

  revalidatePath('/profile/[id]', 'page') // или конкретный путь
  return playlist
}