'use client'

import { UserMinus, UserPlus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { toggleLikedArtist } from '@/src/services/liked/toggleLikedArtist'

interface Props {
  artistId: string
  isLiked: boolean
}

export const LikeArtistButton = ({ artistId, isLiked }: Props) => {
  const router = useRouter()
  const [optimisticLiked, setOptimisticLiked] = useState(isLiked)
  const [isPending, startTransition] = useTransition()

  const handleClick = () => {
    const next = !optimisticLiked
    setOptimisticLiked(next)

    startTransition(async () => {
      try {
        await toggleLikedArtist(artistId)
        router.refresh()
      } catch (error) {
        console.error(error)
        setOptimisticLiked(!next)
      }
    })
  }

  return (
    <button
      className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/10 disabled:opacity-70"
      onClick={handleClick}
      disabled={isPending}
      title={optimisticLiked ? 'Отписаться' : 'Подписаться'}
    >
      {optimisticLiked ? (
        <UserMinus size={18} className="text-fuchsia-400" />
      ) : (
        <UserPlus size={18} />
      )}
      {optimisticLiked ? 'Отписаться' : 'Подписаться'}
    </button>
  )
}