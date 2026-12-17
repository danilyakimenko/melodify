import { getTracks } from '@/src/services/tracks/getTracks'
import { getAlbums } from '@/src/services/albums/getAlbums'
import { UnauthorizedPrompt } from '@/src/features/UnauthorizedPrompt'
import { getServerSession } from 'next-auth'

import { TrackGrid } from '@/src/features/TrackGrid'
import { authOptions } from '@/src/shared/api/authOptions'
import { AlbumGrid } from '@/src/features/AlbumGrid'

export default async function Page() {
  const tracks = await getTracks()
  const albums = await getAlbums()
  const session = await getServerSession(authOptions)

  return (
    <main className="relative min-h-screen text-white">
      <div className="container mx-auto px-4 pt-10 md:px-8">
        {session ? (
          <div className="container mx-auto px-4 pt-10 md:px-8 lg:pl-30 flex flex-col gap-10">
            <AlbumGrid albums={albums} />
            <TrackGrid initialTracks={tracks} />
          </div>
        ) : (
          <UnauthorizedPrompt />
        )}
      </div>
    </main>
  )
}