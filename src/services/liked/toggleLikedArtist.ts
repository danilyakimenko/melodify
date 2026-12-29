'use server'

import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'
import { revalidatePath } from 'next/cache'
import { prisma } from '@/src/shared/lib/prisma'

export const toggleLikedArtist = async (artistId: string) => {
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id

  if (!userId) {
    throw new Error('Пользователь не авторизован')
  }

  const existing = await prisma.likedArtist.findUnique({
    where: {
      userId_artistId: { userId, artistId },
    },
  })

  if (existing) {
    await prisma.likedArtist.delete({ where: { id: existing.id } })
  } else {
    await prisma.likedArtist.create({ data: { userId, artistId } })
  }

  revalidatePath('/')
  revalidatePath(`/profile/${userId}`)
  revalidatePath(`/artist/${artistId}`)
}