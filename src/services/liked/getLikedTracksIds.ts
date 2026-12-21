import { prisma } from '@/src/shared/lib/prisma'
import { Session } from 'next-auth'

export const getLikedTracksIds = async (session: Session) => {
  const likedTracks = await prisma.likedTrack.findMany({
    where: { userId: session.user.id },
    select: { trackId: true },
  })

  return new Set(likedTracks.map(lt => lt.trackId))
}
