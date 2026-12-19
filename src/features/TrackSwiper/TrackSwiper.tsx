'use client'

import { Music } from 'lucide-react'
import { CardSwiper } from '@/src/features/CardSwiper'
import { TrackCard } from '@/src/features/TrackCard'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { Track } from '@prisma/client'

interface Props {
  tracks: Track[]
  title: string
}

export const TrackSwiper = ({ tracks, title }: Props) => {
  const { currentTrack, isPlaying, playTrack } = usePlayerStore()

  return (
    <CardSwiper
      title={title}
      icon={Music}
      items={tracks}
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