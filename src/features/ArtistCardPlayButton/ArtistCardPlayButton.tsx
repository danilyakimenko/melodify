'use client'

import { useState } from 'react'
import { Play, Pause } from 'lucide-react'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { cn } from 'cn'
import { getTracksByArtistId } from '@/src/services/tracks/getTracksByArtistId'

interface Props {
  artistId: string
  mode?: 'transparent' | 'default'
}

export const ArtistCardPlayButton = ({ artistId, mode = 'default' }: Props) => {
  const { playPlaylist, togglePlayPause, isPlaying, queueId } = usePlayerStore()
  const [isLoading, setIsLoading] = useState(false)

  // Артист уже загружен в плеер (в очереди)
  const isThisArtistActive = queueId === artistId
  // Артист активен И играет
  const isThisArtistPlaying = isThisArtistActive && isPlaying

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (isLoading) return

    // Если этот артист уже в очереди — просто toggle play/pause
    if (isThisArtistActive) {
      togglePlayPause()
      return
    }

    // Иначе — загружаем треки артиста и запускаем с queueId = artistId
    setIsLoading(true)
    try {
      const tracks = await getTracksByArtistId(artistId)
      if (tracks.length > 0) {
        playPlaylist(tracks, artistId)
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
      aria-label={isThisArtistPlaying ? "Пауза" : "Воспроизвести треки артиста"}
    >
      {isThisArtistPlaying ? (
        <Pause size={18} fill="currentColor" />
      ) : (
        <Play size={18} fill="currentColor" className="ml-0.5" />
      )}
    </button>
  )
}