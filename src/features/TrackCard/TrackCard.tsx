'use client'

import { Track } from '@/src/shared/api/tracks'
import { useRef } from 'react'
import Image from 'next/image'

export const TrackCard = ({ track }: { track: Track}) => {
  const audioRef = useRef<HTMLAudioElement>(null)

  const handlePlayback = () => {
    const audio = audioRef.current

    if (!audio) return

    if (audio.paused) {
      audio.play().catch((error) => console.error('Playback failed:', error))
    } else {
      audio.pause()
    }
  }


  return (
    <div
      className="w-50 flex flex-col items-center p-3 h-full gap-2 rounded-md hover:bg-gray-500"
      onClick={handlePlayback}
      key={track.id}>
      <Image
        className="rounded-md w-40 h-40 object-cover"
        src={track.image}
        width={160}
        height={160}
        alt=""
      />
      <div className="flex flex-col w-full gap-2 cursor-pointer">
        <h2>{track.title}</h2>
        <h3>{track.author}</h3>
      </div>
      <audio ref={audioRef} src={track.audio} preload="none" />
    </div>
  )
}