'use client'

import { useState } from 'react'
import { Heart } from 'lucide-react'
import { Track } from '@/src/shared/api/tracks'
import { addTrackToLiked } from '@/src/shared/api/addTrackToLiked'

interface Props {
  track: Track
  isLikedTrack: boolean
}

export const LikeButton = ({ track, isLikedTrack: initialLiked }: Props) => {
  const [isLiked, setIsLiked ] = useState<boolean>(initialLiked)
  const [isPending, setIsPending] = useState(false)

  const handleClick = async () => {
    if (isPending) return
    setIsPending(true)
    try {
      await addTrackToLiked(track)
      setIsLiked(true)
    } catch (e) {
      console.error(e)
    } finally {
      setIsPending(false)
    }
  }

  return (
    <button
      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
      title={isLiked ? 'Удалить из любимых треков' : 'Добавить в любимые треки'}
      onClick={handleClick}
      disabled={isPending}
    >
      <Heart
        className={isLiked ? 'text-fuchsia-400' : ''}
        size={20}
        fill={isLiked ? 'currentColor' : 'none'}
      />
    </button>
  )
}