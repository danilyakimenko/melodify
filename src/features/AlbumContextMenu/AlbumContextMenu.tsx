'use client'

import { Heart, ListPlus, Share2, Trash2, ExternalLink, Play, Disc3, Mic2, Music2 } from 'lucide-react'

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger
} from '@/src/shared/ui/kit/context-menu'

type AlbumContextMenuProps = {
  children: React.ReactNode
}

export const AlbumContextMenu = ({ children }: AlbumContextMenuProps) => {
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<div />}>{children}</ContextMenuTrigger>

      <ContextMenuContent className="w-56 rounded-xl border border-white/10 bg-[#181818]/95 backdrop-blur-xl">
        {/* 1. Воспроизвести альбом */}
        <ContextMenuItem>
          <Play className="mr-2 h-4 w-4" />
          Воспроизвести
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
          Перейти к артисту
        </ContextMenuItem>

        {/* 4. Перейти к странице альбома */}
        <ContextMenuItem>
          <Disc3 className="mr-2 h-4 w-4" />
          Перейти к альбому
        </ContextMenuItem>

        <ContextMenuSeparator className="bg-white/10" />

        {/* 5. В избранное */}
        <ContextMenuItem>
          <Heart className="mr-2 h-4 w-4" />
          Добавить в любимое
        </ContextMenuItem>

        {/* 6. Поделиться */}
        <ContextMenuItem>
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