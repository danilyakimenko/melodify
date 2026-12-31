'use client'

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
} from '@/src/shared/ui/kit/context-menu'
import { Album } from '@prisma/client'
import { AlbumMenuItems } from '@/src/features/AlbumMenuItems'


type AlbumContextMenuProps = {
  album: Album
  children: React.ReactNode
}

export const AlbumContextMenu = ({ album, children }: AlbumContextMenuProps) => {
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<div />}>{children}</ContextMenuTrigger>
      <ContextMenuContent className="w-56 rounded-xl border border-white/10 bg-[#181818]/95 backdrop-blur-xl">
        <AlbumMenuItems album={album} />
      </ContextMenuContent>
    </ContextMenu>
  )
}