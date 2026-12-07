'use client'

import { Track } from '@/src/shared/api/tracks'
import Image from 'next/image'
import { cn } from '@/src/shared/lib/utils'
import React, { memo } from 'react'
import { Pause, Play } from 'lucide-react'

type TrackCardProps = {
  track: Track
  isActive: boolean
  playing: boolean
  progress?: number
  timeText?: string
  onPlay: (track: Track) => void
  onSeek: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export const TrackCard = memo(({ track, isActive, playing, progress, timeText, onPlay, onSeek }: TrackCardProps) => {
  return (
    <div
      className={cn(
        // Базовые стили: сетка, отступы, скругления и плавные переходы
        "group relative flex h-full flex-col gap-3 rounded-2xl p-3 transition-all duration-300",
        // Стеклянный эффект для обычной карточки
        "border border-white/5 bg-white/5 hover:bg-white/10 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 hover:border-white/10",
        // Активное состояние (когда трек играет)
        isActive && "border-fuchsia-500/30 bg-gradient-to-b from-fuchsia-500/20 to-violet-600/10 shadow-[0_0_20px_rgba(232,121,249,0.15)]"
      )}
      onClick={() => onPlay(track)}
    >
      {/* Обложка и оверлей */}
      <div
        className="relative aspect-square w-full cursor-pointer overflow-hidden rounded-xl"
      >
        <Image
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          src={track.image}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
          alt={track.title}
        />

        {/* Затемнение с иконкой */}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-opacity duration-300",
            isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          )}
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white shadow-xl backdrop-blur-md transition-transform duration-300">
            {playing ? (
              <Pause size={20} fill="currentColor" />
            ) : (
              <Play size={20} fill="currentColor" />
            )}
          </span>
        </div>
      </div>

      {/* Текстовая информация */}
      <div className="flex flex-col items-start w-full gap-0.5 px-1 overflow-hidden">
        <h2 className="w-full truncate text-sm font-semibold text-white">{track.title}</h2>
        <h3 className="w-full truncate text-xs text-white/50">{track.author}</h3>

        {/* Прогресс-бар (появляется только у активного трека) */}
        {progress !== undefined && timeText && (
          <div className="mt-2 flex w-full flex-col gap-1.5">
            <div className="relative flex h-3 items-center">
              {/* Фоновая дорожка */}
              <div className="absolute h-1 w-full rounded-full bg-white/10" />
              {/* Заполненная часть */}
              <div
                className="absolute h-1 rounded-full bg-fuchsia-400 transition-all"
                style={{ width: `${progress}%` }}
              />
              <input
                type="range"
                min={0}
                max={100}
                step={0.1}
                value={progress}
                onChange={onSeek}
                className="absolute h-3 w-full cursor-pointer appearance-none bg-transparent
                  [&::-webkit-slider-thumb]:h-2.5 [&::-webkit-slider-thumb]:w-2.5 [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white
                  [&::-webkit-slider-thumb]:opacity-0 hover:[&::-webkit-slider-thumb]:opacity-100
                  [&::-moz-range-thumb]:h-2.5 [&::-moz-range-thumb]:w-2.5 [&::-moz-range-thumb]:rounded-full
                  [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white
                  [&::-moz-range-thumb]:opacity-0 hover:[&::-moz-range-thumb]:opacity-100"
                aria-label="Перемотка"
              />
            </div>
            <div className="flex justify-between text-[10px] font-medium tabular-nums text-white/40">
              <span>{timeText.split(' / ')[0]}</span>
              <span>{timeText.split(' / ')[1]}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
})

TrackCard.displayName = 'TrackCard'