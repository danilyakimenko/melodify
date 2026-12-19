'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { Repeat, Shuffle, SkipBack, SkipForward, Volume2 } from 'lucide-react'

import { PlayerSlider } from '@/src/features/PlayerBar/ui/PlayerSlider'
import { PlayButton } from '@/src/features/PlayerBar/ui/PlayButton'
import { VolumeIcon } from '@/src/features/PlayerBar/ui/VolumeIcon'
import { formatTime } from '@/src/shared/lib/formatTime'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import Link from 'next/link'

export const PlayerBar = () => {
  const {
    currentTrack, isPlaying, currentTime, duration, volume, isShuffle,
    playRandomTrack, playTrackByDirection, togglePlayPause,
    setCurrentTime, setDuration, setIsPlaying, setVolume, toggleShuffle, toggleMute,
    audio, setAudio
  } = usePlayerStore()

  const localAudioRef = useRef<HTMLAudioElement>(null)

  // Связываем HTML-элемент audio со стором при монтировании
  useEffect(() => {
    if (localAudioRef.current) {
      setAudio(localAudioRef.current)
    }
  }, [setAudio])

  // Навешиваем слушатели событий
  useEffect(() => {
    const audio = localAudioRef.current
    if (!audio) return

    const onTimeUpdate = () => setCurrentTime(audio.currentTime)
    const onLoadedMetadata = () => setDuration(audio.duration)
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)

    // Логика окончания трека
    const onEnded = () => {
      if (isShuffle) {
        playRandomTrack(true)
      } else {
        playTrackByDirection('next')
      }
    }

    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('loadedmetadata', onLoadedMetadata)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('loadedmetadata', onLoadedMetadata)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
    }
  }, [isShuffle, playRandomTrack, playTrackByDirection, setCurrentTime, setDuration, setIsPlaying])

  const progress = duration ? (currentTime / duration) * 100 : 0

  return (
    <>
      {/* Аудио-тег теперь рендерится тут */}
      <audio ref={localAudioRef} preload="none" />

      <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-7xl">
        <div className="flex h-21 items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/60 px-4 shadow-2xl backdrop-blur-2xl md:px-6">

          {/* Левая часть */}
          <div className="flex w-[30%] min-w-[180px] items-center gap-4">
            {currentTrack ? (
              <>
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/10 shadow-lg">
                  <Image src={currentTrack.image ?? '/images/Default_Track.jpg'} fill alt={currentTrack.title} className="object-cover" />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <Link
                    className="truncate text-sm font-semibold text-white hover:underline"
                    href={`/track/${currentTrack.id}`}
                  >
                    {currentTrack.title}
                  </Link>
                  <Link
                    className="truncate text-xs text-white/60 hover:underline"
                    href={`/artist/${currentTrack.artistId}`}
                  >
                    {currentTrack.artist.name}</Link>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-4 opacity-50">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <Volume2 size={24} className="text-white/40" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white/50">Ничего не играет</span>
                </div>
              </div>
            )}
          </div>

          {/* Центральная часть */}
          <div className="flex max-w-2xl flex-1 flex-col items-center justify-center gap-2 pt-1">
            <div className="flex items-center gap-3">
              <button
                className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full text-white/50 transition-all hover:bg-white/10 hover:text-white active:scale-95"
                onClick={toggleShuffle}
              >
                <Shuffle className={isShuffle ? 'text-fuchsia-400' : ''} size={20} />
              </button>
              <button
                className="flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-all hover:scale-105 hover:bg-white/10 hover:text-white active:scale-95"
                onClick={() => playTrackByDirection('prev')}
              >
                <SkipBack size={20} fill="currentColor" />
              </button>

              <PlayButton
                isPlaying={isPlaying}
                onClick={togglePlayPause}
                disabled={!currentTrack}
              />

              <button
                className="flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-all hover:scale-105 hover:bg-white/10 hover:text-white active:scale-95"
                onClick={() => isShuffle ? playRandomTrack(true) : playTrackByDirection('next')}
              >
                <SkipForward size={20} fill="currentColor" />
              </button>
              <button className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full text-white/50 transition-all hover:bg-white/10 hover:text-white active:scale-95">
                <Repeat size={20} />
              </button>
            </div>

            <div className="flex w-full items-center gap-3">
              <span className="w-10 text-right text-[11px] font-medium tabular-nums text-white/50">{formatTime(currentTime)}</span>
              <PlayerSlider
                value={currentTime}
                max={duration || 0}
                onChange={(e) => {
                  const time = Number(e.target.value)
                  if (audio) audio.currentTime = time
                  setCurrentTime(time)
                }}
                disabled={!currentTrack}
                color="fuchsia"
              />
              <span className="w-10 text-left text-[11px] font-medium tabular-nums text-white/50">{formatTime(duration)}</span>
            </div>
          </div>

          {/* Правая часть */}
          <div className="flex w-[30%] min-w-[120px] items-center justify-end gap-3 text-white/60">
            <button onClick={toggleMute} className="hover:text-white transition-colors">
              <VolumeIcon volume={volume} size={20} />
            </button>
            <PlayerSlider
              value={volume}
              max={1}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-24 flex-none"
              color="white"
            />
          </div>
        </div>
      </div>
    </>
  )
}