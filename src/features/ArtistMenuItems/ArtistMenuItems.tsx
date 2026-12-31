'use client'

import { ListPlus, Share2, Mic2, UserPlus, Radio, Pause, Play } from 'lucide-react'
import Link from 'next/link'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { Artist } from '@prisma/client'
import { toast } from '@/src/shared/ui/kit/toast'
import {
  ContextMenuItem,
  ContextMenuSeparator,
} from '@/src/shared/ui/kit/context-menu'

interface Props {
  artist: Artist
  isPlaying?: boolean
}

export const ArtistMenuItems = ({ artist, isPlaying }: Props) => {
  const { tracks, playPlaylist, togglePlayPause, queueId } = usePlayerStore()

  const tracksFromArtist = tracks.filter((track) => track.artistId === artist.id)

  const isThisArtistActive = queueId === artist.id
  const isThisArtistPlaying = isThisArtistActive && isPlaying

  const handlePlay = () => {
    if (isThisArtistActive) {
      togglePlayPause()
      return
    }
    if (tracksFromArtist.length > 0) {
      playPlaylist(tracksFromArtist, artist.id)
    } else {
      toast.add({ title: 'У артиста нет треков' })
    }
  }

  const handleShareArtist = async () => {
    await navigator.clipboard.writeText(`${window.location.origin}/artist/${artist.id}`)
    toast.add({ title: 'Текст скопирован в буфер обмена' })
  }

  return (
    <>
      {/* 1. Воспроизвести треки артиста */}
      <ContextMenuItem onClick={handlePlay}>
        {isThisArtistPlaying ? (
          <Pause className="mr-2 h-4 w-4" />
        ) : (
          <Play className="mr-2 h-4 w-4" />
        )}
        {isThisArtistPlaying ? 'Пауза' : 'Воспроизвести треки'}
      </ContextMenuItem>

      {/* 2. Включить радио артиста */}
      <ContextMenuItem>
        <Radio className="mr-2 h-4 w-4" />
        Включить радио артиста
      </ContextMenuItem>

      <ContextMenuSeparator className="bg-white/10" />

      {/* 3. Перейти к артисту */}
      <ContextMenuItem>
        <Mic2 className="mr-2 h-4 w-4" />
        <Link href={`/artist/${artist.id}`}>Перейти к артисту</Link>
      </ContextMenuItem>

      {/* 4. Добавить в очередь */}
      <ContextMenuItem>
        <ListPlus className="mr-2 h-4 w-4" />
        Добавить в очередь
      </ContextMenuItem>

      <ContextMenuSeparator className="bg-white/10" />

      {/* 5. Подписаться */}
      <ContextMenuItem>
        <UserPlus className="mr-2 h-4 w-4" />
        Подписаться
      </ContextMenuItem>

      {/* 6. Поделиться */}
      <ContextMenuItem onClick={handleShareArtist}>
        <Share2 className="mr-2 h-4 w-4" />
        Поделиться
      </ContextMenuItem>
    </>
  )
}