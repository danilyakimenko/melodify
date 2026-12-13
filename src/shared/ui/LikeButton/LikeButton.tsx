'use client'

import { useState } from 'react'
import { Heart } from 'lucide-react'
import { Track } from '@/src/shared/api/tracks'
import { addTrackToLiked } from '@/src/shared/api/addTrackToLiked'

interface Props {
  track: Track
}

export const LikeButton = ({ track }: Props) => {
  const [isPending, setIsPending] = useState(false)

  const handleClick = async () => {
    if (isPending) return
    setIsPending(true)
    try {
      await addTrackToLiked(track)
    } catch (e) {
      console.error(e)
    } finally {
      setIsPending(false)
    }
  }

  return (
    <button
      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
      title="В любимое"
      onClick={handleClick}
      disabled={isPending}
    >
      <Heart size={20} />
    </button>
  )
}