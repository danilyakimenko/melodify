'use client'

import { Play, Pause } from 'lucide-react'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { Track } from '@/src/services/tracks/tracks'
import { cn } from '@/src/shared/lib/utils'

export const TrackPagePlayButton = ({ track }: { track: Track }) => {
  const { currentTrack, isPlaying, playTrack, initPlayer, tracks } = usePlayerStore()

  const isCurrent = currentTrack?.id === track.id
  const playing = isCurrent && isPlaying

  const handleClick = () => {
    // Если трека ещё нет в сторе (пользователь зашёл сразу на страницу),
    // добавляем его в список, чтобы next/prev работали
    if (!tracks.some(t => t.id === track.id)) {
      initPlayer([...tracks, track])
    }
    playTrack(track)
  }

  return (
    <button
      onClick={handleClick}
      className={cn(
        "flex h-16 w-16 items-center justify-center rounded-full text-white shadow-[0_0_30px_rgba(217,70,239,0.4)] transition-transform hover:scale-105",
        playing ? "bg-fuchsia-600 hover:bg-fuchsia-500" : "bg-fuchsia-500 hover:bg-fuchsia-400"
      )}
    >
      {playing ? (
        <Pause size={32} fill="currentColor" />
      ) : (
        <Play size={32} fill="currentColor" className="ml-1" />
      )}
    </button>
  )
}