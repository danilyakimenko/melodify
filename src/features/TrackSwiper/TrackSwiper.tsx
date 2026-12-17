'use client'

import { Music } from 'lucide-react'
import { CardSwiper } from '@/src/features/CardSwiper'
import { Track } from '@/src/services/tracks/tracks'
import { TrackCard } from '@/src/features/TrackCard'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'

export const TrackSwiper = ({ tracks }: { tracks: Track[] }) => {
  const { currentTrack, isPlaying, playTrack } = usePlayerStore()

  return (
    <CardSwiper
      title="Треки"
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