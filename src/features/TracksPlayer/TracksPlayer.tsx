'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Track } from '@/src/shared/api/tracks'
import { TrackCard } from '@/src/features/TrackCard'
import { formatTime } from '@/src/shared/lib/formatTime'
import { Repeat, Shuffle, SkipBack, SkipForward, Volume2 } from 'lucide-react'
import Image from 'next/image'
import { PlayerSlider } from '@/src/shared/ui/PlayerSlider'
import { PlayButton } from '@/src/shared/ui/PlayButton'
import { VolumeIcon } from '@/src/shared/ui/VolumeIcon'

const randomTrack = (tracks: Track[], min: number = 0, max: number = tracks.length - 1) => {
  min = Math.ceil(min)
  max = Math.floor(max)

  return tracks[Math.floor(Math.random() * (max - min + 1)) + min]
}

export const TracksPlayer = ({ tracks }: { tracks: Track[] }) => {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.1)
  const [previousVolume, setPreviousVolume] = useState(0.1)
  const [isShuffle, setIsShuffle] = useState<boolean>(false)

  const getCurrentTrackIndex = () => {
    return tracks.findIndex((track: Track) => track.id === currentTrack?.id)
  }

  const getPreviousTrackIndex = () => {
    const currentTrackIndex = getCurrentTrackIndex()

    return currentTrackIndex === 0 ? tracks.length - 1 : currentTrackIndex - 1
  }

  const previousTrack = () => {
    const audio = audioRef.current

    if (!audio) return

    setCurrentTrack(tracks[getPreviousTrackIndex()])
    audio.src = tracks[getPreviousTrackIndex()].audio
    audio.play()
    setIsPlaying(true)
  }

  const nextTrack = () => {
    const audio = audioRef.current

    if (!audio) return

    const trackIndex = getCurrentTrackIndex(tracks)
    const nextTrackIndex = trackIndex === tracks.length - 1 ? 0 : + trackIndex + 1
    const randomSong = randomTrack(tracks)
    setCurrentTrack(isShuffle ? randomSong : tracks[nextTrackIndex])
    audio.src = isShuffle ? randomSong.audio : tracks[nextTrackIndex].audio
    setIsPlaying(true)
    audio.play()
  }

  useEffect(() => {
    const randomSong = randomTrack(tracks)
    const audio = audioRef.current

    if (!audio) return

    setCurrentTrack(randomSong)
    audio.src = randomSong.audio

  }, [])

  useEffect(() => {
    const audio = audioRef.current

    if (!audio) return

    audio.volume = volume

    const onTimeUpdate = () => setCurrentTime(audio.currentTime)
    const onLoadedMetadata = () => setDuration(audio.duration)
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    const onEnded = () => {
      setCurrentTime(0)
      const trackIndex = getCurrentTrackIndex(tracks)
      const nextTrackIndex = trackIndex === tracks.length - 1 ? 0 : + trackIndex + 1
      const randomSong = randomTrack(tracks)
      setCurrentTrack(isShuffle ? randomSong : tracks[nextTrackIndex])
      audio.src = isShuffle ? randomSong.audio : tracks[nextTrackIndex].audio

      audio.play()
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
  }, [volume, currentTrack, isShuffle])

  const handlePlayback = useCallback((track: Track) => {
    const audio = audioRef.current

    if (!audio) return

    if (currentTrack?.id === track.id) {
      if (audio.paused) {
        audio.play().catch(console.error)
      } else {
        audio.pause()
      }
      return
    }

    setCurrentTrack(track)
    setCurrentTime(0)
    setDuration(0)
    audio.src = track.audio
    audio.play().catch(console.error)
  }, [currentTrack])

  const handleSeek = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    if (!audio) return

    const time = Number(e.target.value)
    audio.currentTime = time
    setCurrentTime(time)
  }, [])

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number(e.target.value)
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  const toggleMute = () => {
    if (volume > 0) {
      setPreviousVolume(volume)
      setVolume(0)

      if (audioRef.current) {
        audioRef.current.volume = 0
      }
    } else {
        const newVolume = previousVolume > 0 ? previousVolume : 0.5
        setVolume(newVolume)

        if (audioRef.current) {
          audioRef.current.volume = newVolume
        }
    }
  }

  const progress = duration ? (currentTime / duration) * 100 : 0
  const timeText = `${formatTime(currentTime)} / ${formatTime(duration)}`

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0a0a] text-white selection:bg-fuchsia-500/30">

      {/* 1. Динамический фон от обложки */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {currentTrack ? (
          <div
            className="absolute inset-0 opacity-40 blur-[120px] transition-all duration-1000 ease-in-out scale-110 bg-center bg-cover"
            style={{
              backgroundImage: `url(${currentTrack.image})`,
            }}
          />
        ) : (
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-fuchsia-900/40 via-[#0a0a0a] to-[#0a0a0a]" />
        )}
        {/* Затемняющий слой, чтобы текст всегда читался */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[50px]" />
      </div>

      {/* 2. Основной контент */}
      <div className="relative z-10 container mx-auto px-4 pb-36 pt-10 md:px-8">

        {/* Стеклянный контейнер для сетки */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-2xl sm:p-6">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {tracks.map((track) => {
              const isActive = currentTrack?.id === track.id

              return (
                <TrackCard
                  track={track}
                  isActive={isActive}
                  playing={isActive && isPlaying}
                  progress={isActive ? progress : undefined}
                  timeText={isActive ? timeText : undefined}
                  onPlay={handlePlayback}
                  onSeek={handleSeek}
                  key={track.id}
                />
              )
            })}
          </div>
        </div>

        <audio ref={audioRef} preload="none" />

        {/* 3. Нижняя панель (Now Playing Bar) */}
        <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-7xl">
          <div className="flex h-21 items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/60 px-4 shadow-2xl backdrop-blur-2xl md:px-6">

            {/* Левая часть: Инфо о треке */}
            <div className="flex w-[30%] min-w-[180px] items-center gap-4">
              {currentTrack ? (
                <>
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/10 shadow-lg">
                    <Image src={currentTrack.image} fill alt={currentTrack.title} className="object-cover" />
                  </div>
                  <div className="flex flex-col overflow-hidden">
                    <span className="truncate text-sm font-semibold text-white">{currentTrack.title}</span>
                    <span className="truncate text-xs text-white/60">{currentTrack.author}</span>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-4 opacity-50">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <Volume2 size={24} className="text-white/40" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-white/50">Ничего не играет</span>
                    <span className="text-xs text-white/40">Выберите трек</span>
                  </div>
                </div>
              )}
            </div>

            {/* Центральная часть: Плеер */}
            <div className="flex max-w-2xl flex-1 flex-col items-center justify-center gap-2 pt-1">

              {/* Блок управления (Prev, Play, Next) */}
              <div className="flex items-center gap-3">
                <button
                  className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full
                   text-white/50 transition-all hover:scale-105 hover:bg-white/10 hover:text-white active:scale-95"
                  aria-label="Перемешать"
                  onClick={() => setIsShuffle(!isShuffle)}
                >
                  <Shuffle className={isShuffle ? 'text-fuchsia-400' : ''} size={20} />
                </button>

                <button
                  className="flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-all hover:scale-105 hover:text-white hover:bg-white/10 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:bg-transparent"
                  aria-label="Предыдущий трек"
                  onClick={previousTrack}
                >
                  <SkipBack size={20} fill="currentColor" />
                </button>

                <PlayButton
                  isPlaying={isPlaying}
                  onClick={() => currentTrack && handlePlayback(currentTrack)}
                  disabled={!currentTrack}
                />

                <button
                  className="flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-all hover:scale-105 hover:text-white hover:bg-white/10 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:bg-transparent"
                  aria-label="Следующий трек"
                  onClick={nextTrack}
                >
                  <SkipForward size={20} fill="currentColor" />
                </button>

                <button
                  className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full text-white/50 transition-all hover:scale-105 hover:bg-white/10 hover:text-white active:scale-95"
                  aria-label="Повтор"
                >
                  <Repeat size={20} />
                </button>
              </div>

              <div className="flex w-full items-center gap-3">
                <span className="w-10 text-right text-[11px] font-medium tabular-nums text-white/50">{formatTime(currentTime)}</span>

                <PlayerSlider
                  value={currentTime}
                  max={duration || 0}
                  onChange={handleSeek}
                  disabled={!currentTrack}
                  color="fuchsia"
                />

                <span className="w-10 text-left text-[11px] font-medium tabular-nums text-white/50">{formatTime(duration)}</span>
              </div>
            </div>

            {/* Правая часть: Громкость */}
            <div className="flex w-[30%] min-w-[120px] items-center justify-end gap-3 text-white/60">
              <button
                className="hover:text-white transition-colors focus:outline-none"
                onClick={toggleMute}
                title={volume === 0 ? 'Включить звук' : 'Выключить звук'}
              >
                <VolumeIcon volume={volume} size={20} />
              </button>

              <PlayerSlider
                value={volume}
                max={1}
                onChange={handleVolume}
                className="w-24 flex-none"
                color="white"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}