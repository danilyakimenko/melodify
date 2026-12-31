'use client'

import { useEffect } from 'react'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { Track } from '@prisma/client'

export const PlayerInitializer = ({ tracks }: { tracks: Track[] }) => {
  const initPlayer = usePlayerStore((state) => state.initPlayer)
  console.log('tracks[0]:', tracks[0])
  console.log('keys:', Object.keys(tracks[0] ?? {}))
  console.log('youtubeVideoId:', tracks[0]?.youtubeVideoId)

  useEffect(() => {
    if (tracks.length > 0) {
      initPlayer(tracks)
    }
  }, [tracks, initPlayer])

  return null
}