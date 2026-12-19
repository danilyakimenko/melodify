'use client'

import { useRouter } from 'next/navigation'
import { Heart, ListPlus, Share2, Trash2, ExternalLink, Play, Pause } from 'lucide-react'
import { useLikedStore } from '@/src/services/liked/useLikedStore'
import { cn } from '@/src/shared/lib/utils'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger
} from '@/src/shared/ui/kit/context-menu'
import { Track } from '@prisma/client'
import { toggleLikedTrack } from '@/src/services/liked/toggleLikedTrack'


type TrackContextMenuProps = {
  track: Track
  isPlaying: boolean
  onPlay: (track: Track) => void
  children: React.ReactNode
}

export const TrackContextMenu = ({ track, isPlaying, onPlay, children }: TrackContextMenuProps) => {
  const router = useRouter()
  const isLiked = useLikedStore(state => state.isTrackLiked(track.id))
  const addLikedTrack = useLikedStore(state => state.addLikedTrack)
  const removeLikedTrack = useLikedStore(state => state.removeLikedTrack)

  const handleToggleLike = async () => {
    await toggleLikedTrack(track.id)
  }

  return (
    <ContextMenu>
      <ContextMenuTrigger render={<div />}>{children}</ContextMenuTrigger>

      <ContextMenuContent className="w-56 rounded-xl border border-white/10 bg-[#181818]/95 backdrop-blur-xl">
        <ContextMenuItem onClick={() => onPlay(track)}>
          {isPlaying ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
          {isPlaying ? 'Пауза' : 'Воспроизвести'}
        </ContextMenuItem>

        <ContextMenuSeparator className="bg-white/10" />

        <ContextMenuItem onClick={() => router.push(`/track/${track.id}`)}>
          <ExternalLink className="mr-2 h-4 w-4" />
          Перейти к треку
        </ContextMenuItem>

        <ContextMenuItem onClick={() => router.push(`/album/${track.albumId}`)}>
          <ExternalLink className="mr-2 h-4 w-4" />
          Перейти к альбому
        </ContextMenuItem>

        <ContextMenuItem onClick={() => router.push(`/artist/${track.artistId}`)}>
          <ExternalLink className="mr-2 h-4 w-4" />
          Перейти к артисту
        </ContextMenuItem>

        <ContextMenuSeparator className="bg-white/10" />

        <ContextMenuItem onClick={handleToggleLike}>
          <Heart className={cn("mr-2 h-4 w-4", isLiked && "fill-fuchsia-500 text-fuchsia-500")} />
          {isLiked ? 'Удалить из любимых' : 'Добавить в любимое'}
        </ContextMenuItem>

        <ContextMenuItem>
          <ListPlus className="mr-2 h-4 w-4" />
          Добавить в плейлист
        </ContextMenuItem>

        <ContextMenuSeparator className="bg-white/10" />

        <ContextMenuItem>
          <Share2 className="mr-2 h-4 w-4" />
          Поделиться
        </ContextMenuItem>

        <ContextMenuSeparator className="bg-white/10" />

        <ContextMenuItem className="text-red-400 focus:bg-red-500/10 focus:text-red-400">
          <Trash2 className="mr-2 h-4 w-4" />
          Удалить из медиатеки
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}