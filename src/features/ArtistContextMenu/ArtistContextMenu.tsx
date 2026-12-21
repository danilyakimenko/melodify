'use client'

import { ListPlus, Share2, Mic2, UserPlus, Radio, Pause, Play } from 'lucide-react'

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger
} from '@/src/shared/ui/kit/context-menu'

import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import Link from 'next/link'
import { Artist } from '@prisma/client'
import { toast } from '@/src/shared/ui/kit/toast'

type ArtistContextMenuProps = {
  artist: Artist
  children: React.ReactNode
}

export const ArtistContextMenu = ({ artist, children }: ArtistContextMenuProps) => {
  const { tracks, playTrack, isPlaying } = usePlayerStore()
  const tracksFromArtist = tracks.filter(track => track.artistId === artist.id)

  const handleShareArtist = async () => {
    await navigator.clipboard.writeText(`http://localhost:3000/artist/${artist.id}`)
    toast.add({
      title: "Текст скопирован в буфер обмена"
    })
  }

  return (
    <ContextMenu>
      <ContextMenuTrigger render={<div />}>{children}</ContextMenuTrigger>

      <ContextMenuContent className="w-56 rounded-xl border border-white/10 bg-[#181818]/95 backdrop-blur-xl">
        {/* 1. Воспроизвести треки артиста */}
        <ContextMenuItem onClick={() => playTrack(tracksFromArtist[0])}>
          {isPlaying ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
          {isPlaying ? 'Пауза' : 'Воспроизвести треки'}
        </ContextMenuItem>

        {/* 2. Перемешать и воспроизвести */}
        <ContextMenuItem>
          <Radio className="mr-2 h-4 w-4" />
          Включить радио артиста
        </ContextMenuItem>

        <ContextMenuSeparator className="bg-white/10" />

        {/* 3. Открыть страницу артиста */}
        <ContextMenuItem>
          <Mic2 className="mr-2 h-4 w-4" />
          <Link href={`/artist/${artist.id}`}> Перейти к артисту</Link>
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
      </ContextMenuContent>
    </ContextMenu>
  )
}