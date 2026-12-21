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

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  if (!session) return <UnauthorizedPrompt />

  const tracks = await getTracks()
  const albums = await getAlbums()
  const artists = await getArtists()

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