'use client'

import { Music } from 'lucide-react'
import { CardSwiper } from '@/src/features/CardSwiper'
import { Track } from '@/src/services/tracks/tracks'
import { TrackCard } from '@/src/features/TrackCard'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { LikedTrack } from '@/src/services/liked/likedTracks'

interface Props {
  tracks: Track[] | LikedTrack[]
  title: string
  isLikedTracks?: boolean
}

export const TrackSwiper = ({ tracks, title, isLikedTracks = false }: Props) => {
  const { currentTrack, isPlaying, playTrack } = usePlayerStore()


  const normalizedTracks: Track[] = isLikedTracks
    ? (tracks as LikedTrack[]).map((lt) => ({
      ...lt,
      id: lt.trackId,
    }))
    : (tracks as Track[])

  return (
    <CardSwiper
      title={title}
      icon={Music}
      items={normalizedTracks}
      getKey={(track) => track.id}
      renderItem={(track) => {
        const isActive = currentTrack?.id === track.id

        return (
          <TrackCard
            track={track}
            isActive={isActive}
            playing={isActive && isPlaying}
            onPlay={() => playTrack(track)}
          />
        )
      }}
    />
  )
}