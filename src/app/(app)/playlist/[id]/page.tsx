import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ListMusic } from 'lucide-react'
import { getPlaylistById } from '@/src/services/playlists/getPlaylistById'
import { TracksList } from '@/src/features/TracksList'
import { PlayQueueButton } from '@/src/features/PlayQueueButton'
import { formatTotalDuration, parseDuration } from '@/src/shared/lib/duration'

export default async function PlaylistPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const playlist = await getPlaylistById(id)

  if (!playlist) notFound()

  const tracks = playlist.tracks.map(pt => pt.track)

  const totalDuration = tracks.reduce((sum, t) => sum + parseDuration(t.duration), 0)
  const cover = playlist.coverImage ?? tracks[0]?.image ?? '/images/Default_Track.jpg'

  return (
    <main className="relative min-h-screen text-white">
      <div className="relative z-10 container mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-end">
          <div className="relative h-56 w-56 shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-2xl md:h-64 md:w-64">
            <Image src={cover} alt={playlist.title} fill sizes="256px" className="object-cover" priority />
          </div>

          <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">
            <div className="mb-3 flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-fuchsia-400">
              <ListMusic size={14} />
              <span>Плейлист</span>
            </div>

            <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">{playlist.title}</h1>

            {playlist.description && (
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70">{playlist.description}</p>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-white/70 md:justify-start">
              <Link href={`/profile/${playlist.userId}`} className="font-semibold text-white hover:underline">
                {playlist.user.name ?? 'Пользователь'}
              </Link>
              <span>•</span>
              <span>{tracks.length} треков, {formatTotalDuration(totalDuration)}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PlayQueueButton tracks={tracks} queueId={playlist.id} />
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="mb-6 text-2xl font-bold tracking-tight">Треки</h2>
          {tracks.length > 0 ? (
            <TracksList tracks={tracks} columnName="artist" />
          ) : (
            <p className="text-sm text-white/50">В плейлисте пока нет треков</p>
          )}
        </div>
      </div>
    </main>
  )
}