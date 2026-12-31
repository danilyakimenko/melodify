'use client'

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
} from '@/src/shared/ui/kit/context-menu'
import { Artist } from '@prisma/client'
import { ArtistMenuItems } from '@/src/features/ArtistMenuItems'


type ArtistContextMenuProps = {
  artist: Artist
  children: React.ReactNode
}

export const ArtistContextMenu = ({ artist, children }: ArtistContextMenuProps) => {
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<div />}>{children}</ContextMenuTrigger>
      <ContextMenuContent className="w-56 rounded-xl border border-white/10 bg-[#181818]/95 backdrop-blur-xl">
        <ArtistMenuItems artist={artist} />
      </ContextMenuContent>
    </ContextMenu>
  )
}