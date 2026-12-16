'use client'

import { Track } from '@/src/services/tracks/tracks'
import Image from 'next/image'
import { cn } from '@/src/shared/lib/utils'
import React, { memo } from 'react'
import { Pause, Play, Heart, ListPlus, Share2, Trash2, ExternalLink } from 'lucide-react'
import { useRouter } from 'next/navigation'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger
} from '@/src/shared/ui/kit/context-menu'
import { useLikedStore } from '@/src/services/liked/useLikedStore'
import Link from 'next/link'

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
  const router = useRouter()

  const isLiked = useLikedStore(state => state.isTrackLiked(track.id))
  const addLikedTrack = useLikedStore(state => state.addLikedTrack)
  const removeLikedTrack = useLikedStore(state => state.removeLikedTrack)

  const handleToggleLike = () => {
    if (isLiked) {
      removeLikedTrack(track.id)
    } else {
      addLikedTrack(track)
    }
  }

  const cardClasses = cn(
    "group relative flex h-full flex-col gap-3 rounded-2xl p-3 transition-all duration-300 select-none",
    "border border-white/5 bg-white/5 hover:bg-white/10 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 hover:border-white/10",
    "data-[popup-open]:bg-white/10 data-[popup-open]:-translate-y-1 data-[popup-open]:shadow-xl data-[popup-open]:shadow-black/20 data-[popup-open]:border-white/10",
    isActive && "border-fuchsia-500/30 bg-gradient-to-b from-fuchsia-500/20 to-violet-600/10 shadow-[0_0_20px_rgba(232,121,249,0.15)]"
  )

  return (
    <ContextMenu>
      <ContextMenuTrigger render={<div className={cardClasses} />}>

        {/* Обложка и оверлей */}
        <div
          className="relative aspect-square w-full cursor-pointer overflow-hidden rounded-xl"
          onClick={() => onPlay(track)}
        >
          <Image
            className="object-cover transition-transform duration-500 group-hover:scale-110 group-data-[popup-open]:scale-110"
            src={track.image}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
            alt={track.title}
          />

          {/* Затемнение с иконкой */}
          <div
            className={cn(
              "absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-opacity duration-300",
              isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-data-[popup-open]:opacity-100'
            )}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white shadow-xl backdrop-blur-md transition-transform duration-300">
              {playing ? (
                <Pause size={20} fill="currentColor" />
              ) : (
                <Play size={20} fill="currentColor" className="ml-1" />
              )}
            </span>
          </div>
        </div>

        {/* Текстовая информация */}
        <div className="flex flex-col items-start w-full gap-0.5 px-1 overflow-hidden">
          <h2 className="w-full truncate text-sm font-semibold text-white hover:underline">
            <Link href={`/track/${track.id}`}>{track.title}</Link>
          </h2>
          <h3 className="w-full truncate text-xs text-white/50 hover:underline">
            <Link href={`/artist/${track.artistId}`}>{track.artist}</Link>
          </h3>

          {/* Прогресс-бар */}
          {progress !== undefined && timeText && (
            <div className="mt-2 flex w-full flex-col gap-1.5">
              <div className="relative flex h-3 items-center">
                <div className="absolute h-1 w-full rounded-full bg-white/10" />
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
      </ContextMenuTrigger>

      {/* Выпадающее меню при клике правой кнопкой мыши */}
      <ContextMenuContent className="w-56 rounded-xl border border-white/10 bg-[#181818]/95 backdrop-blur-xl">

        {/* 1. Воспроизвести / Пауза */}
        <ContextMenuItem onClick={() => onPlay(track)}>
          {playing ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
          {playing ? 'Пауза' : 'Воспроизвести'}
        </ContextMenuItem>

        {/* 2. Перейти на страницу трека (НОВЫЙ ПУНКТ) */}
        <ContextMenuItem onClick={() => router.push(`/track/${track.id}`)}>
          <ExternalLink className="mr-2 h-4 w-4" />
          Перейти к треку
        </ContextMenuItem>

        {/* 3. Перейти на страницу трека (НОВЫЙ ПУНКТ) */}
        <ContextMenuItem onClick={() => router.push(`/album/${track.albumId}`)}>
          <ExternalLink className="mr-2 h-4 w-4" />
          Перейти к альбому
        </ContextMenuItem>

        {/* 4. Перейти на страницу трека (НОВЫЙ ПУНКТ) */}
        <ContextMenuItem onClick={() => router.push(`/artist/${track.artistId}`)}>
          <ExternalLink className="mr-2 h-4 w-4" />
          Перейти к артисту
        </ContextMenuItem>

        {/* 5. Добавить в избранное */}
        <ContextMenuItem onClick={handleToggleLike}>
        <span className="flex items-center gap-2.5">
          <Heart
            className={cn("mr-2 h-4 w-4", isLiked && "fill-fuchsia-500 text-fuchsia-500")}
          />
          {isLiked ? 'Удалить из любимых' : 'Добавить в любимое'}
        </span>
        </ContextMenuItem>

        {/* 6. Добавить в плейлист */}
        <ContextMenuItem>
          <ListPlus className="mr-2 h-4 w-4" />
          Добавить в плейлист
        </ContextMenuItem>

        <ContextMenuSeparator className="bg-white/10" />

        {/* 7. Поделиться */}
        <ContextMenuItem>
          <Share2 className="mr-2 h-4 w-4" />
          Поделиться
        </ContextMenuItem>

        <ContextMenuSeparator className="bg-white/10" />

        {/* 8. Удалить */}
        <ContextMenuItem className="text-red-400 focus:bg-red-500/10 focus:text-red-400">
          <Trash2 className="mr-2 h-4 w-4" />
          Удалить из медиатеки
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
})

TrackCard.displayName = 'TrackCard'