import { getTracks } from '@/src/shared/api/getTracks'
import { getServerSession } from 'next-auth'
import { HeaderClient } from '@/src/features/HeaderClient'

export const Header = async () => {
  const session = await getServerSession()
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