// PlaylistCardPlayButton.tsx
'use client'

import { useState } from 'react'
import { Play, Pause } from 'lucide-react'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'

import { cn } from 'cn'
import { getTracksFromPlaylist } from '@/src/services/playlists/getTracksFromPlaylist'
import { getLikedTracks } from '@/src/services/liked/getLikedTracks'

interface Props {
  playlistId: string
  isLikedSongs?: boolean
  userId?: string
  mode?: 'transparent' | 'default'
}

export const PlaylistCardPlayButton = ({
  playlistId,
  isLikedSongs = false,
  userId,
  mode = 'default',
}: Props) => {
  const { playPlaylist, togglePlayPause, isPlaying, queueId } = usePlayerStore()
  const [isLoading, setIsLoading] = useState(false)

  const isThisPlaylistActive = queueId === playlistId
  const isThisPlaylistPlaying = isThisPlaylistActive && isPlaying

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (isLoading) return

    if (isThisPlaylistActive) {
      togglePlayPause()
      return
    }

    if (isLikedSongs && !userId) {
      console.warn('PlaylistCardPlayButton: нет userId для любимых треков')
      return
    }

    setIsLoading(true)
    try {
      const tracks = isLikedSongs
        ? await getLikedTracks(userId!)
        : await getTracksFromPlaylist(playlistId)

      if (tracks.length > 0) {
        playPlaylist(tracks, playlistId)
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
      aria-label={isThisPlaylistPlaying ? "Пауза" : "Воспроизвести плейлист"}
    >
      {isThisPlaylistPlaying ? (
        <Pause size={18} fill="currentColor" />
      ) : (
        <Play size={18} fill="currentColor" className="ml-0.5" />
      )}
    </button>
  )
}