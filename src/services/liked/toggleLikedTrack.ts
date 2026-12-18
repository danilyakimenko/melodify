'use server'

import { prisma } from '@/src/shared/lib/prisma'
import { LikedTrack } from '@prisma/client'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'
import { revalidatePath } from 'next/cache'

export const toggleLikedTrack = async (trackId: string): Promise<LikedTrack> => {
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id

  if (!userId) {
    throw new Error('Пользователь не авторизован')
  }

  const existing = await prisma.likedTrack.findUnique({
    where: {
      userId_trackId: {
        userId,
        trackId
      }
    }
  })

  let result: LikedTrack

  if (existing) {
    result = await prisma.likedTrack.delete({
      where: { id: existing.id}
    })
  } else {
    result = await prisma.likedTrack.create({
      data: { userId, trackId}
    })
  }

  revalidatePath('/')
  revalidatePath(`/profile/${userId}`)

  return result
}