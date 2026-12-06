'use client'

import { useRef, useState } from 'react'
import { Track, Tracks } from '@/src/shared/api/tracks'
import { TrackCard } from '@/src/features/TrackCard/TrackCard'

export const TracksPlayer = ({ tracks }: { tracks: Tracks[] }) => {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [currentId, setCurrentId] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const handlePlayback = (track: Track) => {
    const audio = audioRef.current

    if (!audio) return

    if (currentId === track.id) {
      if (audio.paused) {
        audio.play().catch((error) => console.error('Playback failed:', error))
      } else {
        audio.pause()
      }
      return
    }

    setCurrentId(track.id)
    audio.src = track.audio
    audio.play().catch(console.error)
  }

  return (
    <div className="grid grid-cols-7 gap-2">
      {tracks.map((track) => {
        const isActive = currentId === track.id

        return (
          <TrackCard
            className={isActive ? 'bg-gray-500' : ''}
            track={track}
            onTrackCardClick={() => handlePlayback(track)}
            key={track.id}
          />
        )
      })}
      <audio
        ref={audioRef}
        onEnded={() => setCurrentId(null)}
        preload="none"
      />
    </div>
  )
}