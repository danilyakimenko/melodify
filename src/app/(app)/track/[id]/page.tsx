import Image from 'next/image'
import Link from 'next/link'
import { Disc3, Globe, Mic2, TrendingUp, Users } from 'lucide-react'
import { notFound, redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'
import { getTrackById } from '@/src/services/tracks/getTrackById'
import { LikeTrackButton } from '@/src/features/LikeTrackButton'
import { TrackPagePlayButton } from '@/src/features/TrackPagePlayButton'
import { AddTrackToPlaylistButton } from '@/src/features/AddTrackToPlaylistButton'
import { ShareButton } from '@/src/features/ShareButton'
import { TrackDropdownButton } from '@/src/features/TrackDropdownButton'
import { getLikedTracksIds } from '@/src/services/liked/getLikedTracksIds'
import { SyncedLyricsPanel } from '@/src/features/SyncedLyricsPanel'
import { ArtistClipPanel } from '@/src/features/ArtistClipPanel'
import { AboutArtistPanel } from '@/src/features/AboutArtistPanel'

export default async function TrackPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const session = await getServerSession(authOptions)
  const userId = session?.user?.id
  if (!userId) redirect('/login')

  const [track, likedTracksIds] = await Promise.all([
    getTrackById(id),
    getLikedTracksIds(userId)
  ])

  if (!track) notFound()

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] text-white pb-32">
      {/* Динамический фон от обложки */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {track.image && (
          <div
            className="absolute inset-0 opacity-80 blur-[40px] scale-110 bg-center bg-cover"
            style={{ backgroundImage: `url(${track.image})` }}
          />
        )}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[60px]" />
      </div>

      {/* Основной контент */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 py-12 md:px-8">
        <div className="flex w-full max-w-4xl flex-col gap-12">
          {/* Карточка трека */}
          <div className="flex w-full flex-col items-center gap-10 rounded-3xl border border-white/10 bg-black/40 p-8 shadow-2xl backdrop-blur-2xl md:flex-row md:items-stretch md:gap-12 md:p-12">
            {/* Обложка */}
            <div className="relative aspect-square w-full max-w-[320px] shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-2xl md:w-1/2">
              <Image
                src={track.image ?? '/images/Default_Track.jpg'}
                alt={track.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent opacity-0 transition-opacity hover:opacity-100" />
            </div>

            {/* Инфо */}
            <div className="flex flex-1 flex-col justify-center text-center md:text-left">
              <div className="mb-4 flex justify-center md:justify-start">
                <div className="flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-fuchsia-400">
                  <Disc3 size={14} />
                  <span>Сингл</span>
                </div>
              </div>

              <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                {track.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-white/70 md:justify-start">
                <Link
                  href={`/artist/${track.artistId}`}
                  className="flex items-center gap-1 font-semibold text-white hover:underline"
                >
                  <Mic2 size={16} />
                  {track.artist.name}
                </Link>
                <span>•</span>
                <span>{track.duration ?? '—'}</span>
              </div>

              {/* Кнопки */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4 md:justify-start">
                <TrackPagePlayButton track={track} />
                <div className="flex items-center gap-3">
                  <LikeTrackButton trackId={track.id} />
                  <AddTrackToPlaylistButton trackId={track.id} />
                  <ShareButton trackId={track.id} />
                  <TrackDropdownButton track={track} mode="rounded" likedTracksIds={likedTracksIds} />
                </div>
              </div>

              {/* Статистика */}
              <div className="mt-10 flex items-center justify-center gap-6 border-t border-white/10 pt-6 md:justify-start">
                <div className="flex flex-col items-center md:items-start">
                  <span className="text-lg font-bold text-white">
                    {new Intl.NumberFormat('ru-RU').format(track.listeners)}
                  </span>
                  <span className="text-xs text-white/50">Прослушиваний</span>
                </div>
              </div>
            </div>
          </div>

          {/* Текст песни */}
          <div className="w-full">
            <div className="mb-6 flex items-center gap-2">
              <h2 className="text-2xl font-bold">Текст песни</h2>
            </div>
            <div className="h-[600px]">
              <SyncedLyricsPanel track={track} />
            </div>
          </div>

          {/* YouTube клип артиста — под текстом */}
          {track.youtubeVideoId && (
            <div className="w-full h-[450px]">
              <ArtistClipPanel
                videoId={track.youtubeVideoId}
                paused={false}
                heightClass="h-full"
              />
            </div>
          )}


        {/* Об артисте */}
          <AboutArtistPanel track={track} />
      </div>
      </div>
    </div>
  )
}