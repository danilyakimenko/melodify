
'use client'

import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { TrackCard } from '@/src/features/TrackCard'
import type { TrackWithArtist } from '@/src/services/tracks/types'

interface Props {
  tracks: TrackWithArtist[]
  likedTracksIds? : Set<string>
}

export const LikedTracksGrid = ({ tracks, likedTracksIds }: Props) => {
  const { playTrack, currentTrack, isPlaying } = usePlayerStore()

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {tracks.map((track) => {
        const isActive = currentTrack?.id === track.id
        return (
          <TrackCard
            track={track}
            isActive={isActive}
            playing={isActive && isPlaying}
            onPlay={() => playTrack(track, tracks)}
            key={track.id}
            isLiked={likedTracksIds?.has(track.id)}
          />
        )
      })}
    </div>
  )
}