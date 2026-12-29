'use server'


import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'
import { revalidatePath } from 'next/cache'
import { prisma } from '@/src/shared/lib/prisma'

export const toggleLikedAlbum = async (albumId: string) => {
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id

  if (!userId) {
    throw new Error('Пользователь не авторизован')
  }

  const existing = await prisma.likedAlbum.findUnique({
    where: {
      userId_albumId: { userId, albumId },
    },
  })

  if (existing) {
    await prisma.likedAlbum.delete({ where: { id: existing.id } })
  } else {
    await prisma.likedAlbum.create({ data: { userId, albumId } })
  }

  revalidatePath('/')
  revalidatePath(`/profile/${userId}`)
  revalidatePath(`/album/${albumId}`)
}