'use client'

import { useEffect } from 'react'
import { Track } from '@/src/services/tracks/tracks'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'

export const PlayerInitializer = ({ tracks }: { tracks: Track[] }) => {
  const initPlayer = usePlayerStore((state) => state.initPlayer)

  useEffect(() => {
    if (tracks.length > 0) {
      initPlayer(tracks)
    }
  }, [tracks, initPlayer])

  return null
}