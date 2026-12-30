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

export const AlbumCardPlayButton = ({ albumId, mode = 'default' }: Props) => {
  const { playPlaylist, togglePlayPause, isPlaying, queueId } = usePlayerStore()
  const [isLoading, setIsLoading] = useState(false)

  // Альбом уже загружен в плеер (в очереди)
  const isThisAlbumActive = queueId === albumId
  // Альбом активен И играет
  const isThisAlbumPlaying = isThisAlbumActive && isPlaying

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (isLoading) return

    // Если этот альбом уже в очереди — просто toggle play/pause
    if (isThisAlbumActive) {
      togglePlayPause()
      return
    }

    // Иначе — загружаем треки и запускаем с queueId = albumId
    setIsLoading(true)
    try {
      const tracks = await getTracksFromAlbum(albumId)
      if (tracks.length > 0) {
        playPlaylist(tracks, albumId)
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
      aria-label={isThisAlbumPlaying ? "Пауза" : "Воспроизвести альбом"}
    >
      {isThisAlbumPlaying ? (
        <Pause size={18} fill="currentColor" />
      ) : (
        <Play size={18} fill="currentColor" className="ml-0.5" />
      )}
    </button>
  )
}