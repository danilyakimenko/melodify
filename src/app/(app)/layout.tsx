import { Header } from '@/src/features/Header'
import { PlayerBar } from '@/src/features/PlayerBar'
import { DynamicBackground } from '@/src/features/DynamicBackground'
import { LibrarySidebar } from '@/src/features/LibrarySidebar'
import { NowPlayingSidebar } from '@/src/features/NowPlayingSidebar'
import { PlayerInitializer } from '@/src/features/PlayerInitializer'
import { getTracks } from '@/src/services/tracks/getTracks'
import { getAlbums } from '@/src/services/albums/getAlbums'
import { getArtists } from '@/src/services/artists/getArtists'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'
import { UnauthorizedPrompt } from '@/src/features/UnauthorizedPrompt'
import { Toaster } from '@/src/shared/ui/kit/toast'
import { getLikedTracks } from '@/src/services/liked/getLikedTracks'
import { getLikedAlbums } from '@/src/services/liked/getLikedAlbums'
import { getLikedArtists } from '@/src/services/liked/getLikedArtists'

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id

  if (!userId) return <UnauthorizedPrompt />

  const [tracks, albums, artists] = await Promise.all([
    getLikedTracks(userId),
    getLikedAlbums(userId),
    getLikedArtists(userId)
  ])

  return (
    <>
      <Toaster/>
      <PlayerInitializer tracks={tracks} />
      <Header />
      <DynamicBackground />
      <NowPlayingSidebar />
      <div className="relative z-10 flex">
        <LibrarySidebar albums={albums} artists={artists} />
        <div className="flex-1">{children}</div>
      </div>
      <PlayerBar />
    </>
  )
}