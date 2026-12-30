import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'
import { getLikedTracks } from '@/src/services/liked/getLikedTracks'
import { TracksList } from '@/src/features/TracksList'
import { PlayQueueButton } from '@/src/features/PlayQueueButton'
import { Heart } from 'lucide-react'

export default async function LikedTracksPage() {
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id
  if (!userId) redirect('/login')

  const tracks = await getLikedTracks(userId)

  return (
    <main className="relative min-h-screen text-white">
      <div className="container mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-end">
          {/* Обложка: сердце/градиент (как в Spotify) */}
          <div className="relative flex h-56 w-56 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-fuchsia-600 to-violet-700 shadow-2xl md:h-64 md:w-64">
            <Heart size={96} className="text-white/90" fill="currentColor" />
          </div>

          <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">
            <div className="mb-3 flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-fuchsia-400">
              <Heart size={14} />
              <span>Плейлист</span>
            </div>

            <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Любимые треки
            </h1>

            <p className="mt-4 text-sm text-white/60">
              {tracks.length} треков
            </p>

            <div className="mt-8">
              <PlayQueueButton tracks={tracks} queueId="liked" />
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="mb-6 text-2xl font-bold tracking-tight">Треки</h2>
          {tracks.length > 0 ? (
            <TracksList tracks={tracks} columnName="album" initialCount={tracks.length} hideShowMoreButton />
          ) : (
            <p className="text-sm text-white/50">Пока нет любимых треков</p>
          )}
        </div>
      </div>
    </main>
  )
}