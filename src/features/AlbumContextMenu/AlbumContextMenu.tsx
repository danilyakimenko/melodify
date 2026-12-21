'use client'

import { Heart, ListPlus, Share2, Trash2, Play, Disc3, Mic2, Pause } from 'lucide-react'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger
} from '@/src/shared/ui/kit/context-menu'

import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import Link from 'next/link'
import { Album } from '@prisma/client'
import { toast } from '@/src/shared/ui/kit/toast'

type AlbumContextMenuProps = {
  album: Album
  children: React.ReactNode
}

export const AlbumContextMenu = ({ album, children }: AlbumContextMenuProps) => {
  const { tracks, playTrack, isPlaying } = usePlayerStore()
  const tracksFromAlbum = tracks.filter(track => track.albumId === album.id)
  const firstTrack = tracksFromAlbum[0]

  const handleShareAlbum = async () => {
    await navigator.clipboard.writeText(`http://localhost:3000/album/${album.id}`)
    toast.add({
      title: "Текст скопирован в буфер обмена"
    })
  }

  return (
    <ContextMenu>
      <ContextMenuTrigger render={<div />}>{children}</ContextMenuTrigger>

      <ContextMenuContent className="w-56 rounded-xl border border-white/10 bg-[#181818]/95 backdrop-blur-xl">
        {/* 1. Воспроизвести альбом */}
        <ContextMenuItem onClick={() => playTrack(firstTrack)}>
          {isPlaying ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
          {isPlaying ? 'Пауза' : 'Воспроизвести'}
        </ContextMenuItem>

        {/* 2. Добавить альбом в очередь (или в плейлист) */}
        <ContextMenuItem>
          <ListPlus className="mr-2 h-4 w-4" />
          Добавить в очередь
        </ContextMenuItem>

        <ContextMenuSeparator className="bg-white/10" />

        {/* 3. Перейти к артисту альбома */}
        <ContextMenuItem>
          <Mic2 className="mr-2 h-4 w-4" />
          <Link href={`/artist/${album.artistId}`}>Перейти к артисту</Link>
        </ContextMenuItem>

        {/* 4. Перейти к странице альбома */}
        <ContextMenuItem>
          <Disc3 className="mr-2 h-4 w-4" />
          <Link href={`/album/${album.id}`}>Перейти к альбому</Link>
        </ContextMenuItem>

        <ContextMenuSeparator className="bg-white/10" />

        {/* 5. В избранное */}
        <ContextMenuItem>
          <Heart className="mr-2 h-4 w-4" />
          Добавить в любимое
        </ContextMenuItem>

        {/* 6. Поделиться */}
        <ContextMenuItem onClick={handleShareAlbum}>
          <Share2 className="mr-2 h-4 w-4" />
          Поделиться
        </ContextMenuItem>

        <ContextMenuSeparator className="bg-white/10" />

        {/* 7. Удалить из медиатеки */}
        <ContextMenuItem className="text-red-400 focus:bg-red-500/10 focus:text-red-400">
          <Trash2 className="mr-2 h-4 w-4" />
          Удалить из медиатеки
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}