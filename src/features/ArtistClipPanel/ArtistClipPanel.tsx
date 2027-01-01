'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Play, Film } from 'lucide-react'
import { cn } from '@/src/shared/lib/utils'

interface Props {
  videoId: string | null
  /** Обложка трека — fallback, если YouTube-превью не загрузилось */
  image?: string | null
  /** Можно привязать к isPlaying трека, но по умолчанию не влияет на старт */
  paused?: boolean
  /** Классы высоты для контейнера плеера. По умолчанию h-72 sm:h-80 */
  heightClass?: string
}

export const ArtistClipPanel = ({
  videoId,
  image,
  paused = false,
  heightClass = 'h-72 sm:h-80',
}: Props) => {
  const playerRef = useRef<any>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isReady, setIsReady] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const [posterError, setPosterError] = useState(false)

  // Сбрасываем при смене трека
  useEffect(() => {
    setHasStarted(false)
    setIsReady(false)
    setPosterError(false)
  }, [videoId])

  // Создаём плеер только после клика
  useEffect(() => {
    if (!videoId || !hasStarted) return

    const createPlayer = () => {
      if (!containerRef.current) return
      playerRef.current = new (window as any).YT.Player(containerRef.current, {
        videoId,
        playerVars: {
          autoplay: 0,
          mute: 1,
          controls: 1,
          loop: 1,
          playlist: videoId,
          playsinline: 1,
          modestbranding: 1,
          rel: 0,
          iv_load_policy: 3,
        },
        events: {
          onReady: () => {
            setIsReady(true)
            playerRef.current?.playVideo()
          },
        },
      })
    }

    if ((window as any).YT?.Player) {
      createPlayer()
    } else {
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement('script')
        tag.src = 'https://www.youtube.com/iframe_api'
        document.body.appendChild(tag)
      }
      ;(window as any).onYouTubeIframeAPIReady = createPlayer
    }

    return () => {
      playerRef.current?.destroy()
      playerRef.current = null
    }
  }, [videoId, hasStarted])

  // Пауза/плей по пропсу — только если видео уже запущено
  useEffect(() => {
    if (!isReady || !playerRef.current || !hasStarted) return
    if (paused) {
      playerRef.current.pauseVideo()
    } else {
      playerRef.current.playVideo()
    }
  }, [paused, isReady, hasStarted])

  if (!videoId) return null

  const ytPoster = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
  const fallbackPoster = image ?? '/images/Default_Track.jpg'

  return (
    <div className="flex h-full flex-col gap-2">
      {/* Заголовок */}
      <div className="flex shrink-0 items-center justify-between px-1">
        <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/60">
          <Film size={14} className="text-fuchsia-400" />
          Клип
        </span>
        <span className="text-[11px] font-medium text-white/30">
          YouTube
        </span>
      </div>

      {/* Плеер / превью */}
      <div
        className={cn(
          'relative w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40 shadow-2xl backdrop-blur-xl',
          heightClass
        )}
      >
        {/* Контейнер для iframe */}
        <div ref={containerRef} className="h-full w-full" />

        {/* Оверлей до клика: превью + кнопка Play */}
        {!hasStarted && (
          <button
            type="button"
            onClick={() => setHasStarted(true)}
            className="group absolute inset-0 z-10 flex items-center justify-center overflow-hidden bg-black/50 transition-colors hover:bg-black/40"
            aria-label="Воспроизвести клип"
          >
            {/* Превью YouTube (или обложка трека, если превью не загрузилось) */}
            {posterError ? (
              <Image
                src={fallbackPoster}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={ytPoster}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
                onError={() => setPosterError(true)}
              />
            )}

            {/* Затемнение для читаемости кнопки */}
            <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/30" />

            {/* Кнопка Play */}
            <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform group-hover:scale-105">
              <Play size={24} fill="currentColor" className="ml-1" />
            </span>
          </button>
        )}
      </div>
    </div>
  )
}