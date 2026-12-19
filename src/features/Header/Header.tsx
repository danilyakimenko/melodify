import { getServerSession } from 'next-auth'
import { HeaderClient } from '@/src/features/HeaderClient'
import { authOptions } from '@/src/shared/api/authOptions'

export const Header = async () => {
  const session = await getServerSession(authOptions)

  if (!session) throw new Error('Пользователь не авторизован')

  const profileId = session.user.id

  return (
    <HeaderClient
      session={session}
      profileId={profileId}
    />
  )
}