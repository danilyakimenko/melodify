'use client'

import { useRouter } from 'next/navigation'
import { Heart, ListPlus, Share2, Trash2, ExternalLink, Play, Pause } from 'lucide-react'
import { cn } from '@/src/shared/lib/utils'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger
} from '@/src/shared/ui/kit/context-menu'
import { toggleLikedTrack } from '@/src/services/liked/toggleLikedTrack'
import { TrackMenuTarget } from '@/src/features/TrackCard/TrackCard'
import { toast } from '@/src/shared/ui/kit/toast'
import { AddTrackToPlaylistButton } from '@/src/features/AddTrackToPlaylistButton'
import { useState } from 'react'
import { AddToPlaylistModal } from '@/src/features/AddToPlaylistModal'


type TrackContextMenuProps = {
  track: TrackMenuTarget
  isPlaying: boolean
  onPlay: (track: TrackMenuTarget) => void
  isLiked?: boolean
  children: React.ReactNode
}

export const TrackContextMenu = ({ track, isPlaying, onPlay, isLiked, children }: TrackContextMenuProps) => {
  const router = useRouter()
  const [isAddToPlaylistOpen, setIsAddToPlaylistOpen] = useState(false)

  const handleToggleLike = async () => {
    await toggleLikedTrack(track.id)
  }

  const handleShareTrack = async () => {
    await navigator.clipboard.writeText(`http://localhost:3000/track/${track.id}`)
    toast.add({
      title: "Текст скопирован в буфер обмена"
    })
  }

  return (
    <>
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

        <ContextMenuItem onClick={() => setIsAddToPlaylistOpen(true)}>
          <ListPlus className="mr-2 h-4 w-4" />
          Добавить в плейлист
        </ContextMenuItem>

        <ContextMenuSeparator className="bg-white/10" />

        <ContextMenuItem onClick={handleShareTrack}>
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
      <AddToPlaylistModal
        trackId={track.id}
        open={isAddToPlaylistOpen}
        onOpenChange={setIsAddToPlaylistOpen}
      />
    </>
  )
}