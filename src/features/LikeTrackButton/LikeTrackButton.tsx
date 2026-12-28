'use client'

import { useOptimistic, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Heart } from 'lucide-react'
import { Track } from '@prisma/client'
import { toggleLikedTrack } from '@/src/services/liked/toggleLikedTrack'

interface Props {
  track: Track
  isLiked: boolean
}

export const LikeTrackButton = ({ track, isLiked }: Props) => {
  const router = useRouter()
  const [optimisticLiked, setOptimisticLiked] = useOptimistic(isLiked)
  const [, startTransition] = useTransition()

  const handleClick = () => {
    startTransition(async () => {
      setOptimisticLiked(!optimisticLiked)
      try {
        await toggleLikedTrack(track.id)
        router.refresh()
      } catch (error) {
        console.error(error)
      }
    })
  }

  return (
    <button
      onClick={handleClick}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-70"
      title={optimisticLiked ? 'Удалить из любимых треков' : 'Добавить в любимые треки'}
    >
      <Heart
        className={optimisticLiked ? 'text-fuchsia-400' : ''}
        size={20}
        fill={optimisticLiked ? 'currentColor' : 'none'}
      />
    </button>
  )
}