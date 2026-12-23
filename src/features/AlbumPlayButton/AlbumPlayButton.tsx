'use client'

import { Play } from 'lucide-react'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { PlayerTrack } from '@/src/services/player/types'

export const AlbumPlayButton = ({ tracks }: { tracks: PlayerTrack[] }) => {
  const playPlaylist = usePlayerStore((state) => state.playPlaylist)

  return (
    <button
      onClick={() => playPlaylist(tracks)}
      className="flex h-14 w-14 items-center justify-center rounded-full bg-fuchsia-500 ..."
      aria-label="Воспроизвести альбом"
    >
      <Play size={28} fill="currentColor" className="ml-1" />
    </button>
  )
}