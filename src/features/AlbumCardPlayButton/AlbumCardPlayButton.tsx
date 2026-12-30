'use client'

import { useState } from 'react'
import { Play, Pause } from 'lucide-react'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { getTracksFromAlbum } from '@/src/services/tracks/getTracksFromAlbum'
import { cn } from 'cn'

interface Props {
  albumId: string
  mode?: 'transparent' | 'default'
}


export const AlbumCardPlayButton = ({ albumId, mode = 'default' }:Props) => {
  const { playPlaylist, isPlaying, tracks } = usePlayerStore()
  const [isLoading, setIsLoading] = useState(false)

  // Опционально: определить, играет ли уже этот альбом
  const isThisAlbumPlaying =
    isPlaying && tracks.length > 0 && tracks[0]?.albumId === albumId
  // если в PlayerTrack нет albumId, можно сравнивать по набору id или хранить queueId в сторе

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (isLoading) return
    setIsLoading(true)
    try {
      const tracks = await getTracksFromAlbum(albumId)
      if (tracks.length > 0) {
        playPlaylist(tracks)
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full bg-fuchsia-500 text-white shadow-lg transition-transform hover:scale-105 hover:bg-fuchsia-400 disabled:opacity-50",
        mode === 'transparent' ? 'bg-transparent hover:bg-transparent' : ''
      )}
      aria-label="Воспроизвести альбом"
    >
      {isThisAlbumPlaying ? (
        <Pause size={18} fill="currentColor" />
      ) : (
        <Play size={18} fill="currentColor" className="ml-0.5" />
      )}
    </button>
  )
}