'use client'

import Link from 'next/link'
import { MoreHorizontal, Music2 } from 'lucide-react'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { LikeTrackButton } from '@/src/features/LikeTrackButton'
import { SyncedLyricsPanel } from '@/src/features/SyncedLyricsPanel'
import { TrackVisual } from '@/src/features/TrackVisual'
import { ArtistClipPanel } from '@/src/features/ArtistClipPanel'
import { AboutArtistPanel } from '@/src/features/AboutArtistPanel'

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
          <AboutArtistPanel track={currentTrack} />
        </>
      )}
    </aside>
  )
}