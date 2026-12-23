'use client'

import { Pause, Play } from 'lucide-react'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { PlayerTrack } from '@/src/services/player/types'
import { cn } from '@/src/shared/lib/utils'

export const AlbumPlayButton = ({ tracks }: { tracks: PlayerTrack[] }) => {
  const { playPlaylist, isPlaying} = usePlayerStore()


  return (
    <button
      onClick={() => playPlaylist(tracks)}
      className={cn(
        "flex h-16 w-16 items-center justify-center rounded-full text-white shadow-[0_0_30px_rgba(217,70,239,0.4)] transition-transform hover:scale-105",
        isPlaying ? "bg-fuchsia-600 hover:bg-fuchsia-500" : "bg-fuchsia-500 hover:bg-fuchsia-400"
      )}
      aria-label="Воспроизвести альбом"
    >
      {isPlaying ? (
        <Pause size={32} fill="currentColor" />
      ) : (
        <Play size={32} fill="currentColor" className="ml-1" />
      )}
    </button>
  )
}