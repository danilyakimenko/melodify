'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Film, Image as ImageIcon } from 'lucide-react'
import { cn } from '@/src/shared/lib/utils'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'

interface Props {
  image: string | null
  canvasUrl?: string | null
  alt: string
  className?: string
  defaultShowCanvas?: boolean
  hideToggle?: boolean
}

export const TrackVisual = ({
  image,
  canvasUrl,
  alt,
  className,
  defaultShowCanvas = true,
  hideToggle = false,
}: Props) => {
  const { isPlaying } = usePlayerStore()

  const videoRef = useRef<HTMLVideoElement>(null)
  const [showCanvas, setShowCanvas] = useState(defaultShowCanvas)

  // Сброс при смене трека
  useEffect(() => {
    setShowCanvas(defaultShowCanvas)
  }, [canvasUrl, defaultShowCanvas])

  // Управление воспроизведением: только по showCanvas, не по isPlaying
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (canvasUrl && showCanvas && isPlaying) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [canvasUrl, showCanvas, isPlaying])

  const hasVideo = Boolean(canvasUrl)
  const isVideoActive = hasVideo && showCanvas

  return (
    <div className={cn('group relative h-full w-full overflow-hidden', className)}>
      {isVideoActive ? (
        <video
          ref={videoRef}
          src={canvasUrl!}
          poster={image ?? '/images/Default_Track.jpg'}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        />
      ) : (
        <Image
          src={image ?? '/images/Default_Track.jpg'}
          fill
          alt={alt}
          className="object-cover"
        />
      )}

      {hasVideo && !hideToggle && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setShowCanvas((prev) => !prev)
          }}
          className="absolute right-2 top-2 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white/80 opacity-0 backdrop-blur-md transition-all hover:bg-black/70 hover:text-white group-hover:opacity-100"
          aria-label={showCanvas ? 'Показать обложку' : 'Показать видео'}
          title={showCanvas ? 'Показать обложку' : 'Показать видео'}
        >
          {showCanvas ? <ImageIcon size={14} /> : <Film size={14} />}
        </button>
      )}
    </div>
  )
}