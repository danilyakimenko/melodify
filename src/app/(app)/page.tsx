import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'
import { getTracks } from '@/src/services/tracks/getTracks'
import { getAlbums } from '@/src/services/albums/getAlbums'
import { getArtists } from '@/src/services/artists/getArtists'
import { getLikedTracks } from '@/src/services/liked/getLikedTracks'
import { getLikedTracksIds } from '@/src/services/liked/getLikedTracksIds'
import { TrackSwiper } from '@/src/features/TrackSwiper'
import { AlbumSwiper } from '@/src/features/AlbumSwiper'
import { ArtistSwiper } from '@/src/features/ArtistSwiper'
import { redirect } from 'next/navigation'

export default async function Page() {
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id

  if (!userId) return redirect('/login')

  const [tracks, albums, artists, likedTracks, likedTracksIds] = await Promise.all([
    getTracks(),
    getAlbums(),
    getArtists(),
    getLikedTracks(userId),
    getLikedTracksIds(userId),
  ])

  return (
    <main className="relative min-h-screen text-white">
      <div className="container mx-auto flex flex-col gap-10 px-4 pt-10 pb-36 md:px-8 lg:pl-72">
        <TrackSwiper
          tracks={likedTracks}
          likedTracksIds={likedTracksIds}
          title="Любимые треки"
        />
        <TrackSwiper
          tracks={tracks}
          likedTracksIds={likedTracksIds}
          title="Треки"

        />
        <AlbumSwiper albums={albums} />
        <ArtistSwiper artists={artists} />
      </div>
    </main>
  )
}