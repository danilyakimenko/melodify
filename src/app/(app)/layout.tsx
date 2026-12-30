import { Header } from '@/src/features/Header'
import { PlayerBar } from '@/src/features/PlayerBar'
import { DynamicBackground } from '@/src/features/DynamicBackground'
import { LibrarySidebar } from '@/src/features/LibrarySidebar'
import { NowPlayingSidebar } from '@/src/features/NowPlayingSidebar'
import { PlayerInitializer } from '@/src/features/PlayerInitializer'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'
import { UnauthorizedPrompt } from '@/src/features/UnauthorizedPrompt'
import { Toaster } from '@/src/shared/ui/kit/toast'
import { getLikedTracks } from '@/src/services/liked/getLikedTracks'
import { getLikedAlbums } from '@/src/services/liked/getLikedAlbums'
import { getLikedArtists } from '@/src/services/liked/getLikedArtists'
import { getLikedTracksIds } from '@/src/services/liked/getLikedTracksIds'
import { LikedInitializer } from '@/src/features/LikedInitializer'
import { getPlaylistsByUserId } from '@/src/services/playlists/getPlaylistsByUserId'

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id

  if (!userId) return <UnauthorizedPrompt />

  const [tracks, albums, artists, playlists] = await Promise.all([
    getLikedTracks(userId),
    getLikedAlbums(userId),
    getLikedArtists(userId),
    getPlaylistsByUserId(userId)
  ])

  const [likedTracksIds] = await Promise.all([
    getLikedTracksIds(userId),
    // getLikedAlbumsIds(userId),
    // getLikedArtistsIds(userId),
  ])

  const playlistsTabItems = playlists.map((p) => ({
    id: p.id,
    title: p.title,
    image: p.coverImage ?? null, // или обложка первого трека, если есть
    authorId: p.userId,
    author: { name: p.user?.name ?? 'Пользователь' },
    tracksCount: p._count?.tracks ?? 0,
  }))

  return (
    <>
      <Toaster/>
      <PlayerInitializer tracks={tracks} />
      <LikedInitializer likedTracksIds={Array.from(likedTracksIds)} />
      <Header />
      <DynamicBackground />
      <NowPlayingSidebar />
      <div className="relative z-10 flex">
        <LibrarySidebar albums={albums} artists={artists} playlists={playlistsTabItems} />
        <div className="flex-1">{children}</div>
      </div>
      <PlayerBar />
    </>
  )
}