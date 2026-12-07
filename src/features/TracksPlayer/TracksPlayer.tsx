'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Track } from '@/src/shared/api/tracks'
import { TrackCard } from '@/src/features/TrackCard/TrackCard'
import { formatTime } from '@/src/shared/lib/formatTime'
import { Pause, Play, Volume2 } from 'lucide-react'
import Image from 'next/image'

export const TracksPlayer = ({ tracks }: { tracks: Track[] }) => {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = volume

    const onTimeUpdate = () => setCurrentTime(audio.currentTime)
    const onLoadedMetadata = () => setDuration(audio.duration)
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    const onEnded = () => {
      setIsPlaying(false)
      setCurrentTime(0)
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
  }, [volume])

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

  const progress = duration ? (currentTime / duration) * 100 : 0
  const timeText = `${formatTime(currentTime)} / ${formatTime(duration)}`

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0a0a] text-white selection:bg-fuchsia-500/30">

      {/* 1. Динамический фон от обложки */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {currentTrack ? (
          <div
            className="absolute inset-0 opacity-40 blur-[120px] transition-all duration-1000 ease-in-out scale-110"
            style={{
              backgroundImage: `url(${currentTrack.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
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
              <button
                onClick={() => currentTrack && handlePlayback(currentTrack)}
                disabled={!currentTrack}
                className="group flex h-10 w-10 items-center justify-center rounded-full bg-white
                 text-black shadow-lg transition-all hover:scale-105 hover:bg-fuchsia-400 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:bg-white"
              >
                {isPlaying ? (
                  <Pause size={22} fill="currentColor" className="text-black" />
                ) : (
                  <Play size={22} fill="currentColor" className="ml-[2px] text-black" />
                )}
              </button>

              <div className="flex w-full items-center gap-3">
                <span className="w-10 text-right text-[11px] font-medium tabular-nums text-white/50">{formatTime(currentTime)}</span>

                <div className="group relative flex h-4 flex-1 items-center">
                  <div className="absolute h-1.5 w-full rounded-full bg-white/10" />
                  <div
                    className="absolute h-1.5 rounded-full bg-fuchsia-400 shadow-[0_0_10px_rgba(232,121,249,0.5)] transition-all group-hover:bg-fuchsia-300"
                    style={{ width: `${progress}%` }}
                  />
                  <input
                    type="range"
                    min={0}
                    max={duration || 0}
                    step={0.1}
                    value={currentTime}
                    onChange={handleSeek}
                    disabled={!currentTrack}
                    className="absolute h-4 w-full cursor-pointer appearance-none bg-transparent disabled:cursor-default
                    [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none
                    [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white
                    [&::-webkit-slider-thumb]:opacity-0 group-hover:[&::-webkit-slider-thumb]:opacity-100
                    [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:rounded-full
                    [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white
                    [&::-moz-range-thumb]:opacity-0 group-hover:[&::-moz-range-thumb]:opacity-100"
                  />
                </div>

                <span className="w-10 text-left text-[11px] font-medium tabular-nums text-white/50">{formatTime(duration)}</span>
              </div>
            </div>

            {/* Правая часть: Громкость */}
            <div className="flex w-[30%] min-w-[120px] items-center justify-end gap-3 text-white/60">
              <Volume2 size={20} className="hover:text-white transition-colors" />

              <div className="group relative flex h-4 w-24 items-center">
                <div className="absolute h-1.5 w-full rounded-full bg-white/10" />
                <div
                  className="absolute h-1.5 rounded-full bg-white transition-all group-hover:bg-fuchsia-400"
                  style={{ width: `${volume * 100}%` }}
                />
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={volume}
                  onChange={handleVolume}
                  aria-label="Громкость"
                  className="absolute h-4 w-full cursor-pointer appearance-none bg-transparent
                  [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white
                  [&::-webkit-slider-thumb]:opacity-0 group-hover:[&::-webkit-slider-thumb]:opacity-100
                  [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:rounded-full
                  [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white
                  [&::-moz-range-thumb]:opacity-0 group-hover:[&::-moz-range-thumb]:opacity-100"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}