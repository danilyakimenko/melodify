'use client'

import { MoreHorizontal, Pause, Play } from 'lucide-react'
import Image from 'next/image'
import { LikedTracks } from '@/src/services/liked/likedTracks'
import Link from 'next/link'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { TrackContextMenu } from '@/src/features/TrackContextMenu'
import { Track } from '@/src/services/tracks/tracks'


interface Props {
  likedTracks: LikedTracks
}

export const LikedTracksList = ({ likedTracks }: Props) => {
  const { playTrack, isPlaying, currentTrack } = usePlayerStore()

  return (
    <div className="flex flex-col gap-2">
      {/* Заголовок таблицы */}
      <div className="grid grid-cols-[auto_1fr_1fr_auto] gap-4 px-4 py-2 text-xs font-medium uppercase tracking-wider text-white/40">
        <span className="w-8 text-center">#</span>
        <span>Название</span>
        <span>Альбом</span>
        <span className="pr-12 text-right">Время</span>
      </div>

      {/* Строки */}
      {likedTracks.map((likedTrack, index) => {
        const track: Track = { ...likedTrack, id: likedTrack.trackId }
        const isCurrent = currentTrack?.id === track.id
        const playing = isCurrent && isPlaying

        return (
          <TrackContextMenu
            key={likedTrack.id}
            track={track}
            isPlaying={playing}
            onPlay={() => playTrack(track)}
          >
            <div
              className="group grid grid-cols-[auto_1fr_1fr_auto] items-center gap-4 rounded-xl px-4 py-2 transition-colors hover:bg-white/5"
              onDoubleClick={() => playTrack(track)}
            >
              {/* Номер / Кнопка Play / Эквалайзер */}
              <div className="flex w-8 items-center justify-center">
                {playing ? (
                  <button
                    onClick={() => playTrack(track)}
                    className="group/eq relative flex h-4 w-4 items-center justify-center"
                    aria-label="Пауза"
                  >
                    <div className="flex h-4 items-end gap-[2px] group-hover/eq:hidden">
                      <span className="h-3 w-[2px] animate-eq-bounce rounded-full bg-fuchsia-400" style={{ animationDelay: '0ms' }} />
                      <span className="h-4 w-[2px] animate-eq-bounce rounded-full bg-fuchsia-400" style={{ animationDelay: '150ms' }} />
                      <span className="h-2 w-[2px] animate-eq-bounce rounded-full bg-fuchsia-400" style={{ animationDelay: '300ms' }} />
                    </div>
                    <Pause
                      size={16}
                      fill="currentColor"
                      className="hidden text-white group-hover/eq:block"
                    />
                  </button>
                ) : (
                  <>
                    <span className="text-sm text-white/40 group-hover:hidden">{index + 1}</span>
                    <button
                      onClick={() => playTrack(track)}
                      className="hidden text-white group-hover:block"
                    >
                      <Play size={16} fill="currentColor" />
                    </button>
                  </>
                )}
              </div>

              {/* Обложка и название */}
              <div className="flex items-center gap-3 truncate">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md">
                  <Image src={likedTrack.image} alt="" fill className="object-cover" />
                </div>
                <div className="flex flex-col truncate">
                  <Link
                    className="truncate text-sm font-semibold text-white hover:underline"
                    href={`/track/${likedTrack.trackId}`}
                  >
                    {likedTrack.title}
                  </Link>
                  <Link
                    className="truncate text-xs text-white/50 hover:underline"
                    href={`/artist/${likedTrack.artistId}`}
                  >
                    {likedTrack.artist}
                  </Link>
                </div>
              </div>

              {/* Альбом */}
              <Link className="truncate text-sm text-white/50 hover:underline" href={`/album/${likedTrack.albumId}`}>
                {likedTrack.album}
              </Link>

              {/* Время + Действия */}
              <div className="flex items-center justify-end gap-4 pr-2">
                <span className="text-sm tabular-nums text-white/40">{likedTrack.duration}</span>
                <button className="text-white/40 opacity-0 transition-opacity hover:text-white group-hover:opacity-100">
                  <MoreHorizontal size={18} />
                </button>
              </div>
            </div>
          </TrackContextMenu>
        )
      })}
    </div>
  )
}