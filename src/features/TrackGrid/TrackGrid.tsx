'use client'

import { useEffect } from 'react'
import { TrackCard } from '@/src/features/TrackCard'
import { formatTime } from '@/src/shared/lib/formatTime'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { Track } from '@/src/services/tracks/tracks'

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
    <>
      {/* ДИНАМИЧЕСКИЙ ФОН */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {currentTrack ? (
          <div
            className="absolute inset-0 opacity-50 blur-[2px] transition-all duration-1000 ease-in-out scale-110 bg-center bg-cover"
            style={{ backgroundImage: `url(${currentTrack.image})` }}
          />
        ) : (
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-fuchsia-900/40 via-[#0a0a0a] to-[#0a0a0a]" />
        )}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[50px]" />
      </div>

      {/* Сетка карточек */}
      <div className="relative z-10 rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-2xl sm:p-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {tracks.slice(0, 6).map((track) => { // Рендер только 6 карточек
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
    </>
  )
}