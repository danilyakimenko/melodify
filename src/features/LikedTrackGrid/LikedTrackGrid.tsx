'use client'

import { Music2 } from 'lucide-react'
import { TrackCard } from '@/src/features/TrackCard'
import { formatTime } from '@/src/shared/lib/formatTime'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { Section } from '@/src/shared/ui/Section'
import { LikedTrack } from '@/src/services/liked/likedTracks'
import { Track } from '@/src/services/tracks/tracks'

export const LikedTrackGrid = ({ likedTracks }: { likedTracks: LikedTrack[] }) => {
  const { currentTrack, isPlaying, currentTime, duration, playTrack, setCurrentTime, audio } = usePlayerStore()

  const progress = duration ? (currentTime / duration) * 100 : 0
  const timeText = `${formatTime(currentTime)} / ${formatTime(duration)}`

  const normalizedLikedTracks: Track[] = likedTracks.map(track => ({
    ...track,
    id: track.trackId
  }))

  return (
    <Section title="Любимые треки" icon={Music2}>
      <div className="relative z-10">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {normalizedLikedTracks.map((likedTrack) => {
            const isActive = currentTrack?.id === likedTrack.id

            return (
              <TrackCard
                track={likedTrack}
                isActive={isActive}
                playing={isActive && isPlaying}
                progress={isActive ? progress : undefined}
                timeText={isActive ? timeText : undefined}
                onPlay={() => playTrack(likedTrack)}
                onSeek={(e) => {
                  const time = Number(e.target.value)
                  if (audio) audio.currentTime = time
                  setCurrentTime(time)
                }}
                key={likedTrack.id}
              />
            )
          })}
        </div>
      </div>
    </Section>
  )
}