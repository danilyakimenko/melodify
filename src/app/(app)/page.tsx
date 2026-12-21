import { getTracks } from '@/src/services/tracks/getTracks'
import { getAlbums } from '@/src/services/albums/getAlbums'
import { UnauthorizedPrompt } from '@/src/features/UnauthorizedPrompt'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'
import { getArtists } from '@/src/services/artists/getArtists'
import { getLikedTracks } from '@/src/services/liked/getLikedTracks'
import { ArtistSwiper } from '@/src/features/ArtistSwiper'
import { AlbumSwiper } from '@/src/features/AlbumSwiper'
import { TrackSwiper } from '@/src/features/TrackSwiper'
import { getLikedTracksIds } from '@/src/services/liked/getLikedTracksIds'

export default async function Page() {
  const session = await getServerSession(authOptions)

  if (!session) throw new Error('Пользователь не авторизован')

  const tracks = await getTracks()
  const albums = await getAlbums()
  const artists = await getArtists()
  const likedTracks = await getLikedTracks(session.user.id)
  const likedTracksIds = await getLikedTracksIds(session)

  return (
    <main className="relative min-h-screen text-white">
      <div className="container mx-auto px-4 pt-10 md:px-8">
        {session ? (
          <div className="container mx-auto px-4 pt-10 md:px-8 lg:pl-30 flex flex-col gap-10 pb-36">
            <TrackSwiper tracks={likedTracks} likedTracksIds={likedTracksIds} title="Любимые треки" />
            <TrackSwiper tracks={tracks} title="Треки" />
            <AlbumSwiper albums={albums} />
            <ArtistSwiper artists={artists} />
          </div>
        ) : (
          <UnauthorizedPrompt />
        )}
      </div>
    </main>
  )
}