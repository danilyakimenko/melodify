'use client'

import { useState } from 'react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/src/shared/ui/kit/dropdown-menu'
import { MoreHorizontal } from 'lucide-react'
import { TrackMenuItems } from '@/src/features/TrackMenuItems'
import { Track } from '@prisma/client'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { AddToPlaylistModal } from '@/src/features/AddToPlaylistModal'

interface Props {
  track: Track
  tracks: Track[]
  isPlaying: boolean
  likedTracks?: Set<string>
}

export const TrackDropdown = ({ track, tracks, isPlaying, likedTracks }: Props) => {
  const { playTrack } = usePlayerStore()
  const [isAddToPlaylistOpen, setIsAddToPlaylistOpen] = useState(false)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <button
              className="text-white/40 opacity-0 transition-opacity hover:text-white group-hover:opacity-100"
              aria-label="Действия"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreHorizontal size={18} />
            </button>
          }
        />
        <DropdownMenuContent className="w-56 rounded-xl border border-white/10 bg-[#181818]/95 backdrop-blur-xl">
          <TrackMenuItems
            track={track}
            isPlaying={isPlaying}
            onPlay={() => playTrack(track, tracks)}
            isLiked={likedTracks?.has(track.id)}
            onOpenAddToPlaylist={() => setIsAddToPlaylistOpen(true)}
          />
        </DropdownMenuContent>
      </DropdownMenu>

      <AddToPlaylistModal
        trackId={track.id}
        open={isAddToPlaylistOpen}
        onOpenChange={setIsAddToPlaylistOpen}
      />
    </>
  )
}