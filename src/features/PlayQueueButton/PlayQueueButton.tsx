'use client'

import { Pause, Play } from 'lucide-react'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { PlayerTrack } from '@/src/services/player/types'
import { cn } from '@/src/shared/lib/utils'

interface Props {
  tracks: PlayerTrack[]
  queueId?: string // чтобы понимать, играет ли именно эта очередь
  className?: string
}

export const PlayQueueButton = ({ tracks, queueId, className }: Props) => {
  const { playPlaylist, isPlaying, queueId: currentQueueId } = usePlayerStore()

  const isThisQueuePlaying = isPlaying && queueId != null && currentQueueId === queueId

  return (
    <button
      onClick={() => playPlaylist(tracks, queueId)}
      disabled={tracks.length === 0}
      className={cn(
        'flex h-16 w-16 items-center justify-center rounded-full text-white shadow-[0_0_30px_rgba(217,70,239,0.4)] transition-transform hover:scale-105 disabled:opacity-50',
        isThisQueuePlaying ? 'bg-fuchsia-600 hover:bg-fuchsia-500' : 'bg-fuchsia-500 hover:bg-fuchsia-400',
        className
      )}
      aria-label="Воспроизвести"
    >
      {isThisQueuePlaying ? (
        <Pause size={32} fill="currentColor" />
      ) : (
        <Play size={32} fill="currentColor" className="ml-1" />
      )}
    </button>
  )
}