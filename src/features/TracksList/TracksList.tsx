'use client'

import { useRef, useState } from 'react'
import { Heart, MoreHorizontal, Pause, Play } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { TrackContextMenu } from '@/src/features/TrackContextMenu'
import { cn } from '@/src/shared/lib/utils'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/src/shared/ui/kit/dropdown-menu'
import { TrackMenuItems } from '@/src/features/TrackMenuItems'
import { AddToPlaylistModal } from '@/src/features/AddToPlaylistModal'

interface TrackListItem {
  id: string
  title: string
  audio: string
  image: string | null
  duration: string | null
  artistId: string
  artist: { name: string }
  albumId: string | null
  album?: { title: string } | null
  listeners?: number
}

interface Props {
  tracks: TrackListItem[]
  columnName: 'artist' | 'listeners' | 'album'
  initialCount?: number
  likedTracks?: Set<string>
  hideShowMoreButton?: boolean
}

const COLUMN_TITLES: Record<Props['columnName'], string> = {
  artist: 'Исполнитель',
  listeners: 'Прослушивания',
  album: 'Альбом',
}

export const TracksList = ({
  tracks,
  columnName,
  initialCount = 6,
  likedTracks,
  hideShowMoreButton,
}: Props) => {
  const { playTrack, isPlaying, currentTrack } = usePlayerStore()
  const [isExpanded, setIsExpanded] = useState(false)
  const [addToPlaylistTrackId, setAddToPlaylistTrackId] = useState<string | null>(null)

  const firstTracks = tracks.slice(0, initialCount)
  const restTracks = tracks.slice(initialCount)
  const hasMore = restTracks.length > 0

  const scrollPositionRef = useRef<number>(0)

  const handleToggle = () => {
    // Запоминаем позицию до переключения
    scrollPositionRef.current = window.scrollY

    setIsExpanded((prev) => !prev)

    // После перерисовки восстанавливаем позицию
    requestAnimationFrame(() => {
      window.scrollTo({
        top: scrollPositionRef.current,
        behavior: 'instant', // или 'auto' (без плавности)
      })
    })
  }

  const renderColumn = (track: TrackListItem) => {
    switch (columnName) {
      case 'album':
        return (
          <Link
            className="block w-full truncate text-left text-sm text-white/50 hover:underline"
            href={`/album/${track.albumId}`}
          >
            {track.album?.title}
          </Link>
        )
      case 'artist':
        return (
          <Link
            className="block w-full truncate text-left text-sm text-white/50 hover:underline"
            href={`/artist/${track.artistId}`}
          >
            {track.artist.name}
          </Link>
        )
      case 'listeners':
        return (
          <span className="block w-full truncate text-left text-sm tabular-nums text-white/50">
            {track.listeners}
          </span>
        )
    }
  }

  const renderTrack = (track: TrackListItem, index: number) => {
    const isCurrent = currentTrack?.id === track.id
    const playing = isCurrent && isPlaying

    return (
      <TrackContextMenu
        key={track.id}
        track={track}
        isPlaying={playing}
        isLiked={likedTracks?.has(track.id)}
        onPlay={() => playTrack(track, tracks)}
      >
        <div
          className="group grid grid-cols-[auto_1fr_1fr_auto] items-center gap-4 rounded-xl px-4 py-2 transition-colors hover:bg-white/5"
          onDoubleClick={(e) => {
            // Игнорируем двойной клик по кнопкам и ссылкам
            if ((e.target as HTMLElement).closest('button, a, [role="menu"]')) return
            playTrack(track, tracks)
          }}
        >
          {/* Номер / Кнопка Play / Эквалайзер */}
          <div className="flex w-8 items-center justify-center">
            {playing ? (
              <button
                onClick={() => playTrack(track, tracks)}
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
                  onClick={() => playTrack(track, tracks)}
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
              <Image
                src={track.image ?? '/images/Default_Track.jpg'}
                alt=""
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col truncate">
              <Link
                className="truncate text-sm font-semibold text-white hover:underline"
                href={`/track/${track.id}`}
              >
                {track.title}
              </Link>
              <Link
                className="truncate text-xs text-white/50 hover:underline"
                href={`/artist/${track.artistId}`}
              >
                {track.artist.name}
              </Link>
            </div>
          </div>

          {/* Настраиваемая колонка */}
          {renderColumn(track)}

          {/* Время + Действия */}
          <div className="flex items-center justify-end gap-4 pr-2">
            {likedTracks?.has(track.id) && (
              <Heart
                size={16}
                className="fill-fuchsia-500 text-fuchsia-500"
              />
            )}
            <span className="text-sm tabular-nums text-white/40">{track.duration}</span>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button
                    className="text-white/40 opacity-0 transition-opacity hover:text-white group-hover:opacity-100"
                    aria-label="Действия"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MoreHorizontal size={18} />
                  </button>
                }
              />
              <DropdownMenuContent className="w-56 rounded-xl border border-white/10 bg-[#181818]/95 backdrop-blur-xl">
                <TrackMenuItems
                  track={track}
                  isPlaying={playing}
                  onPlay={() => playTrack(track, tracks)}
                  isLiked={likedTracks?.has(track.id)}
                  onOpenAddToPlaylist={() => setAddToPlaylistTrackId(track.id)}
                />
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </TrackContextMenu>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      {/* Заголовок таблицы */}
      <div className="grid grid-cols-[auto_1fr_1fr_auto] gap-4 px-4 py-2 text-xs font-medium uppercase tracking-wider text-white/40">
        <span className="w-8 text-center">#</span>
        <span className="text-left">Название</span>
        <span className="text-left">{COLUMN_TITLES[columnName]}</span>
        <span className="pr-12 text-right">Время</span>
      </div>

      {/* Первые initialCount треков — всегда видны */}
      {firstTracks.map((track, i) => renderTrack(track, i))}

      {/* Остальные — плавно раскрываются */}
      {hasMore && (
        <div
          className={cn(
            'grid transition-all duration-300 ease-out',
            isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          )}
        >
          <div className="overflow-hidden">
            {restTracks.map((track, i) => renderTrack(track, initialCount + i))}
          </div>
        </div>
      )}

      {/* Кнопка "Показать все" / "Свернуть" */}
      {hasMore && !hideShowMoreButton && (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={handleToggle}
            className="rounded-full border border-white/10 bg-white/5 px-6 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            {isExpanded ? 'Свернуть' : 'Показать все'}
          </button>
        </div>
      )}

      <AddToPlaylistModal
        trackId={addToPlaylistTrackId ?? ''}
        open={addToPlaylistTrackId !== null}
        onOpenChange={(open) => !open && setAddToPlaylistTrackId(null)}
      />
    </div>
  )
}