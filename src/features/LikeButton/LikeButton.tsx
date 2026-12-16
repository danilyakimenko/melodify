'use client'

import { Heart } from 'lucide-react'
import { Track } from '@/src/services/tracks/tracks'
import { useLikedStore } from '@/src/services/liked/useLikedStore'

export const LikeButton = ({ track }: {track: Track}) => {
  const isLiked = useLikedStore(state => state.isTrackLiked(track.id))
  const addLikedTrack = useLikedStore(state => state.addLikedTrack)
  const removeLikedTrack = useLikedStore(state => state.removeLikedTrack)

  const handleToggleLike = () => {
    if (isLiked) {
      removeLikedTrack(track.id)
    } else {
      addLikedTrack(track)
    }
  }

  return (
    <button
      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
      title={isLiked ? 'Удалить из любимых треков' : 'Добавить в любимые треки'}
      onClick={handleToggleLike}

    >
      <Heart
        className={isLiked ? 'text-fuchsia-400' : ''}
        size={20}
        fill={isLiked ? 'currentColor' : 'none'}
      />
    </button>
  )
}