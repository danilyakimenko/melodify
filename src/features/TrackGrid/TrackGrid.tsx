'use client'

import { useEffect } from 'react'
import { Music2 } from 'lucide-react'
import { TrackCard } from '@/src/features/TrackCard'
import { formatTime } from '@/src/shared/lib/formatTime'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { Track } from '@/src/services/tracks/tracks'
import { Section } from '@/src/shared/ui/Section'

export const TrackGrid = ({ initialTracks }: { initialTracks: Track[] }) => {
  const { tracks, currentTrack, isPlaying, currentTime, duration, playTrack, setCurrentTime, audio, initPlayer } = usePlayerStore()

  useEffect(() => {
    if (initialTracks.length > 0) {
      initPlayer(initialTracks)
    }
  }, [initialTracks, initPlayer])

  const progress = duration ? (currentTime / duration) * 100 : 0
  const timeText = `${formatTime(currentTime)} / ${formatTime(duration)}`

  return (
    <Section title="Треки" icon={Music2}>
      <div className="relative z-10">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {tracks.slice(0, 6).map((track) => {
            const isActive = currentTrack?.id === track.id

            return (
              <TrackCard
                track={track}
                isActive={isActive}
                playing={isActive && isPlaying}
                progress={isActive ? progress : undefined}
                timeText={isActive ? timeText : undefined}
                onPlay={() => playTrack(track)}
                onSeek={(e) => {
                  const time = Number(e.target.value)
                  if (audio) audio.currentTime = time
                  setCurrentTime(time)
                }}
                key={track.id}
              />
            )
          })}
        </div>
      </div>
    </Section>
  )
}