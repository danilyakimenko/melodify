'use server'

import { prisma } from '@/src/shared/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'

export const getUserPlaylistsForSelect = async () => {
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id
  if (!userId) return []
  return prisma.playlist.findMany({
    where: { userId },
    select: { id: true, title: true, coverImage: true },
    orderBy: { updatedAt: 'desc' },
  })
}