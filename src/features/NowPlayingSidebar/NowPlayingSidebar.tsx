'use client'

import Image from 'next/image'
import Link from 'next/link'
import { MoreHorizontal, Music2, Users, TrendingUp, Globe } from 'lucide-react'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { LikeTrackButton } from '@/src/features/LikeTrackButton'
import { SyncedLyricsPanel } from '@/src/features/SyncedLyricsPanel'
import { TrackVisual } from '@/src/features/TrackVisual'
import { ArtistClipPanel } from '@/src/features/ArtistClipPanel'

export const NowPlayingSidebar = () => {
  const { currentTrack } = usePlayerStore()

  return (
    <aside className="fixed right-0 top-14 bottom-0 z-40 hidden w-120 flex-col gap-8 overflow-y-auto border-l border-white/10 bg-black/40 p-6 backdrop-blur-xl scrollbar-thin [scrollbar-color:rgba(255,255,255,0.2)_transparent] xl:flex overscroll-contain">
      {/* Хедер */}
      <div className="flex shrink-0 items-center justify-between">
        <span className="text-sm font-semibold text-white/80">Сейчас играет</span>
        <button className="text-white/40 transition-colors hover:text-white" aria-label="Ещё">
          <MoreHorizontal size={18} />
        </button>
      </div>

      {!currentTrack ? (
        // Заглушка, если трек не выбран
        <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/5">
            <Music2 size={28} className="text-white/40" />
          </div>
          <div>
            <p className="text-sm font-medium text-white/70">Ничего не играет</p>
            <p className="mt-1 text-xs text-white/40">Выберите трек, чтобы увидеть текст</p>
          </div>
        </div>
      ) : (
        <>
          {/* Обложка */}
          <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-2xl">
            <TrackVisual image={currentTrack.image} canvasUrl={currentTrack.canvasUrl} alt={currentTrack.title} />
          </div>

          {/* Название и артист */}
          <div className="flex shrink-0 items-start justify-between gap-2">
            <div className="min-w-0">
              <h2 className="truncate text-2xl font-bold text-white hover:underline">
                <Link href={`/track/${currentTrack.id}`}>
                  {currentTrack.title}
                </Link>
              </h2>
              <Link
                href={`/artist/${currentTrack.artistId}`}
                className="truncate text-sm text-white/60 hover:underline"
              >
                {currentTrack.artist.name}
              </Link>
            </div>
            <LikeTrackButton trackId={currentTrack.id} />
          </div>

          {/* Lyrics — фиксируем высоту, чтобы не сжималась */}
          <div className="h-[320px] shrink-0">
            <SyncedLyricsPanel />
          </div>

          {/* YouTube клип артиста — под текстом */}
          {currentTrack.youtubeVideoId && (
            <div className="shrink-0">
              <ArtistClipPanel
                videoId={currentTrack.youtubeVideoId}
                paused={false}
              />
            </div>
          )}

          {/* Об артисте */}
          <div className="shrink-0 rounded-2xl border border-white/10 bg-white/5 p-4">
            <h3 className="mb-3 text-sm font-semibold text-white">Об исполнителе</h3>

            {/* Аватар + имя-ссылка + жанры/страна */}
            <div className="flex items-center gap-3">
              <Link
                href={`/artist/${currentTrack.artistId}`}
                className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/10 transition-transform hover:scale-105"
              >
                <Image
                  src={currentTrack.artist.image ?? '/images/Default_Avatar.png'}
                  alt={currentTrack.artist.name}
                  fill
                  className="object-cover"
                />
              </Link>

              <div className="min-w-0">
                <Link
                  href={`/artist/${currentTrack.artistId}`}
                  className="block truncate text-sm font-semibold text-white hover:underline"
                >
                  {currentTrack.artist.name}
                </Link>

                <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-white/50">
                  {currentTrack.artist.country && (
                    <span className="flex items-center gap-1">
                      <Globe size={12} className="text-fuchsia-400" />
                      {currentTrack.artist.country}
                    </span>
                  )}
                  {currentTrack.artist.country && currentTrack.artist.genres?.length > 0 && (
                    <span>•</span>
                  )}
                  {currentTrack.artist.genres?.slice(0, 2).map((genre) => (
                    <span key={genre}>{genre}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Статистика (если есть) */}
            {(currentTrack.artist.monthlyListeners || currentTrack.artist.followers) && (
              <div className="mt-3 flex items-center gap-4 text-xs text-white/50">
                {currentTrack.artist.monthlyListeners != null && (
                  <span className="flex items-center gap-1.5">
                    <TrendingUp size={14} className="text-fuchsia-400" />
                    {new Intl.NumberFormat('ru-RU').format(currentTrack.artist.monthlyListeners)} слушателей
                  </span>
                )}
                {currentTrack.artist.followers != null && (
                  <span className="flex items-center gap-1.5">
                    <Users size={14} className="text-violet-400" />
                    {new Intl.NumberFormat('ru-RU').format(currentTrack.artist.followers)} подписчиков
                  </span>
                )}
              </div>
            )}

            {/* Био (обрезанное) */}
            {currentTrack.artist.bio && (
              <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-white/60">
                {currentTrack.artist.bio}
              </p>
            )}

            {/* Ссылка «Подробнее» */}
            <Link
              href={`/artist/${currentTrack.artistId}`}
              className="mt-3 inline-block text-xs font-medium text-fuchsia-400 hover:text-fuchsia-300 hover:underline"
            >
              Подробнее об исполнителе
            </Link>
          </div>
        </>
      )}
    </aside>
  )
}