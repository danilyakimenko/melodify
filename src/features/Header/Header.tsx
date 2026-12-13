import { getTracks } from '@/src/shared/api/getTracks'
import { getServerSession } from 'next-auth'
import { HeaderClient } from '@/src/features/HeaderClient'
import { authOptions } from '@/src/shared/api/authOptions'

export const Header = async () => {
  const session = await getServerSession(authOptions)
  const profileId = session?.user?.id
  const tracks = await getTracks()

  return (
    <HeaderClient
      session={session}
      profileId={profileId}
      tracks={tracks}
    />
  )
}