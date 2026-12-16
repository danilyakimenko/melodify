import { MoreHorizontal, Play } from 'lucide-react'
import Image from 'next/image'

import { LikedTracks } from '@/src/shared/api/likedTracks'
import Link from 'next/link'

interface Props {
  likedTracks: LikedTracks
}

export const LikedTracksList = ({ likedTracks }:Props) => {
  return (
    <div className="flex flex-col gap-2">

      {/* Заголовок таблицы */}
      <div className="grid grid-cols-[auto_1fr_1fr_auto] gap-4 px-4 py-2 text-xs font-medium uppercase tracking-wider text-white/40">
        <span className="w-8 text-center">#</span>
        <span>Название</span>
        <span>Альбом</span>
        <span className="pr-12 text-right">Время</span>
      </div>

      {/* Строки треков */}
      {likedTracks.map((likedTrack, index) => (
          <div
            key={likedTrack.id}
            className="group grid grid-cols-[auto_1fr_1fr_auto] items-center gap-4 rounded-xl px-4 py-2 transition-colors hover:bg-white/5"
          >
            {/* Номер / Кнопка Play */}
            <div className="flex w-8 items-center justify-center">
              <span className="text-sm text-white/40 group-hover:hidden">{index + 1}</span>
              <button className="hidden text-white group-hover:block">
                <Play size={16} fill="currentColor" />
              </button>
            </div>

            {/* Обложка и название */}
            <div className="flex items-center gap-3 truncate">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md">
                <Image src={likedTrack.image} alt="" fill className="object-cover" />
              </div>
              <div className="flex flex-col truncate">
                <Link className="truncate text-sm font-semibold text-white hover:underline" href={`/track/${likedTrack.trackId}`}>{likedTrack.title}</Link>
                <Link className="truncate text-xs text-white/50 hover:underline" href={`/artist/${likedTrack.artistId}`}>{likedTrack.artist}</Link>
              </div>
            </div>

            {/* Альбом */}
            <div className="truncate text-sm text-white/50">
              {likedTrack.album}
            </div>

            {/* Время + Действия */}
            <div className="flex items-center justify-end gap-4 pr-2">
              <span className="text-sm tabular-nums text-white/40">{likedTrack.duration}</span>
              <button className="text-white/40 opacity-0 transition-opacity hover:text-white group-hover:opacity-100">
                <MoreHorizontal size={18} />
              </button>
            </div>
          </div>
        )
      )}
    </div>
  )
}