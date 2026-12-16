import { getTracks } from '@/src/services/tracks/getTracks'
import { getServerSession } from 'next-auth'
import { HeaderClient } from '@/src/features/HeaderClient'
import { authOptions } from '@/src/shared/api/authOptions'
import { getAlbums } from '@/src/services/albums/getAlbums'
import { getArtists } from '@/src/services/artists/getArtists'

export const Header = async () => {
  const session = await getServerSession(authOptions)
  const profileId = session?.user?.id
  const tracks = await getTracks()
  const albums = await getAlbums()
  const artists = await getArtists()


  return (
    <HeaderClient
      session={session}
      profileId={profileId}
      tracks={tracks}
      albums={albums}
      artists={artists}
    />
  )
}