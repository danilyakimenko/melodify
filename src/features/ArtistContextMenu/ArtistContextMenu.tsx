'use client'

import { Heart, ListPlus, Share2, Mic2, Music2, UserPlus, Radio } from 'lucide-react'

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger
} from '@/src/shared/ui/kit/context-menu'

type ArtistContextMenuProps = {
  children: React.ReactNode
}

export const ArtistContextMenu = ({ children }: ArtistContextMenuProps) => {
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<div />}>{children}</ContextMenuTrigger>

      <ContextMenuContent className="w-56 rounded-xl border border-white/10 bg-[#181818]/95 backdrop-blur-xl">
        {/* 1. Воспроизвести треки артиста */}
        <ContextMenuItem>
          <Music2 className="mr-2 h-4 w-4" />
          Воспроизвести треки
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
          Перейти к артисту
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
        <ContextMenuItem>
          <Share2 className="mr-2 h-4 w-4" />
          Поделиться
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}