'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

interface Props {
  image: string | null
  canvasUrl?: string | null
  alt: string
  className?: string
}

export const TrackVisual = ({ image, canvasUrl, alt, className }: Props) => {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.play().catch(() => {})
  }, [canvasUrl])

  return (
    <div className={className ?? 'relative h-full w-full overflow-hidden'}>
      {canvasUrl ? (
        <video
          ref={videoRef}
          src={canvasUrl}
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
    </div>
  )
}