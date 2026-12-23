'use client'

import { Music } from 'lucide-react'
import { CardSwiper } from '@/src/features/CardSwiper'
import { TrackCard } from '@/src/features/TrackCard'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { TrackWithArtist } from '@/src/services/tracks/types'

interface Props {
  tracks: TrackWithArtist[]
  title: string
  likedTracksIds? : Set<string>
}

export const TrackSwiper = ({ tracks, title, likedTracksIds }: Props) => {
  const { currentTrack, isPlaying, playTrack } = usePlayerStore()

  return (
    <CardSwiper
      title={title}
      icon={Music}
      items={tracks}
      getKey={(track: TrackWithArtist) => track.id}
      renderItem={(track) => {
        const isActive = currentTrack?.id === track.id

        return (
          <TrackCard
            track={track}
            isLiked={likedTracksIds?.has(track.id)}
            isActive={isActive}
            playing={isActive && isPlaying}
            onPlay={() => playTrack(track, tracks)}
          />
        )
      }}
    />
  )
}