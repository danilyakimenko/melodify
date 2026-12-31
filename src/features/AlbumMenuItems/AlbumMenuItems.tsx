'use client'

import { Heart, ListPlus, Share2, Trash2, Play, Disc3, Mic2, Pause } from 'lucide-react'
import Link from 'next/link'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { Album } from '@prisma/client'
import { toast } from '@/src/shared/ui/kit/toast'
import {
  ContextMenuItem,
  ContextMenuSeparator,
} from '@/src/shared/ui/kit/context-menu'

interface Props {
  album: Album
  isPlaying?: boolean
}

export const AlbumMenuItems = ({ album, isPlaying }: Props) => {
  const { tracks, playPlaylist, togglePlayPause, queueId } = usePlayerStore()

  const tracksFromAlbum = tracks.filter((track) => track.albumId === album.id)
  const firstTrack = tracksFromAlbum[0]

  const isThisAlbumActive = queueId === album.id
  const isThisAlbumPlaying = isThisAlbumActive && isPlaying

  const handlePlay = () => {
    if (isThisAlbumActive) {
      togglePlayPause()
      return
    }
    if (firstTrack) {
      playPlaylist(tracksFromAlbum, album.id)
    } else {
      toast.add({ title: 'В альбоме нет треков' })
    }
  }

  const handleShareAlbum = async () => {
    await navigator.clipboard.writeText(`${window.location.origin}/album/${album.id}`)
    toast.add({ title: 'Текст скопирован в буфер обмена' })
  }

  return (
    <>
      {/* 1. Воспроизвести альбом */}
      <ContextMenuItem onClick={handlePlay}>
        {isThisAlbumPlaying ? (
          <Pause className="mr-2 h-4 w-4" />
        ) : (
          <Play className="mr-2 h-4 w-4" />
        )}
        {isThisAlbumPlaying ? 'Пауза' : 'Воспроизвести'}
      </ContextMenuItem>

      {/* 2. Добавить в очередь */}
      <ContextMenuItem>
        <ListPlus className="mr-2 h-4 w-4" />
        Добавить в очередь
      </ContextMenuItem>

      <ContextMenuSeparator className="bg-white/10" />

      {/* 3. Перейти к артисту */}
      <ContextMenuItem>
        <Mic2 className="mr-2 h-4 w-4" />
        <Link href={`/artist/${album.artistId}`}>Перейти к артисту</Link>
      </ContextMenuItem>

      {/* 4. Перейти к альбому */}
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
    </>
  )
}