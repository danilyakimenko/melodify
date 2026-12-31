'use client'

import { useState } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/src/shared/ui/kit/dropdown-menu'
import { MoreHorizontal } from 'lucide-react'
import { TrackMenuItems } from '@/src/features/TrackMenuItems'
import { Track } from '@prisma/client'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { AddToPlaylistModal } from '@/src/features/AddToPlaylistModal'
import { cn } from '@/src/shared/lib/utils'

interface Props {
  track: Track
  tracks?: Track[]
  isPlaying: boolean
  likedTracks?: Set<string>
  mode?: 'transparent' | 'rounded'
}

export const TrackDropdownButton = ({
  track,
  tracks,
  isPlaying,
  likedTracks,
  mode = 'transparent',
}: Props) => {
  const { playTrack } = usePlayerStore()
  const [isAddToPlaylistOpen, setIsAddToPlaylistOpen] = useState(false)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <button
              className={cn(
                'flex items-center justify-center text-white/40 transition-colors hover:text-white',
                mode === 'transparent'
                  ? 'opacity-0 group-hover:opacity-100'
                  : 'h-12 w-12 rounded-full border border-white/20 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
              )}
              aria-label="Действия"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreHorizontal size={mode === 'rounded' ? 20 : 18} />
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