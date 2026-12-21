'use client'

import { Heart } from 'lucide-react'
import { Track } from '@prisma/client'
import { toggleLikedTrack } from '@/src/services/liked/toggleLikedTrack'

interface Props {
  track: Track
  isLiked: boolean
}

export const LikeTrackButton = ({ track, isLiked }:Props) => {

  return (
    <button
      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
      title={isLiked ? 'Удалить из любимых треков' : 'Добавить в любимые треки'}
      onClick={() => toggleLikedTrack(track.id)}
    >
      <Heart
        className={isLiked ? 'text-fuchsia-400' : ''}
        size={20}
        fill={isLiked ? 'currentColor' : 'none'}
      />
    </button>
  )
}