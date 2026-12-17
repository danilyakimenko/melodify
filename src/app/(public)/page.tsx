import { getTracks } from '@/src/services/tracks/getTracks'
import { getAlbums } from '@/src/services/albums/getAlbums'
import { UnauthorizedPrompt } from '@/src/features/UnauthorizedPrompt'
import { getServerSession } from 'next-auth'
import { TrackGrid } from '@/src/features/TrackGrid'
import { authOptions } from '@/src/shared/api/authOptions'
import { getArtists } from '@/src/services/artists/getArtists'
import { LikedTrackGrid } from '@/src/features/LikedTrackGrid'
import { getLikedTracks } from '@/src/services/liked/getLikedTracks'
import { ArtistSwiper } from '@/src/features/ArtistSwiper'
import { AlbumSwiper } from '@/src/features/AlbumSwiper'
import { TrackSwiper } from '@/src/features/TrackSwiper'

export default async function Page() {
  const tracks = await getTracks()
  const albums = await getAlbums()
  const artists = await getArtists()
  const likedTracks = await getLikedTracks()
  const session = await getServerSession(authOptions)

  return (
    <main className="relative min-h-screen text-white">
      <div className="container mx-auto px-4 pt-10 md:px-8">
        {session ? (
          <div className="container mx-auto px-4 pt-10 md:px-8 lg:pl-30 flex flex-col gap-10 pb-36">
            <LikedTrackGrid likedTracks={likedTracks} />
            <TrackSwiper tracks={tracks} />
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