'use client'

import { useState } from 'react'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
} from '@/src/shared/ui/kit/context-menu'
import { TrackMenuTarget } from '@/src/features/TrackCard/TrackCard'
import { AddToPlaylistModal } from '@/src/features/AddToPlaylistModal'
import { TrackMenuItems } from '@/src/features/TrackMenuItems'


type TrackContextMenuProps = {
  track: TrackMenuTarget
  isPlaying: boolean
  onPlay: (track: TrackMenuTarget) => void
  isLiked?: boolean
  children: React.ReactNode
}

export const TrackContextMenu = ({
  track,
  isPlaying,
  onPlay,
  isLiked,
  children,
}: TrackContextMenuProps) => {
  const [isAddToPlaylistOpen, setIsAddToPlaylistOpen] = useState(false)

  return (
    <>
      <ContextMenu>
        <ContextMenuTrigger render={<div />}>{children}</ContextMenuTrigger>
        <ContextMenuContent className="w-56 rounded-xl border border-white/10 bg-[#181818]/95 backdrop-blur-xl">
          <TrackMenuItems
            track={track}
            isPlaying={isPlaying}
            onPlay={onPlay}
            isLiked={isLiked}
            onOpenAddToPlaylist={() => setIsAddToPlaylistOpen(true)}
          />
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