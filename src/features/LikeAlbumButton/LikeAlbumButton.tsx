'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Heart } from 'lucide-react'
import { toggleLikedAlbum } from '@/src/services/liked/toggleLikedAlbum'

interface Props {
  albumId: string
  isLiked: boolean
}

export const LikeAlbumButton = ({ albumId, isLiked }: Props) => {
  const router = useRouter()
  const [optimisticLiked, setOptimisticLiked] = useState(isLiked)
  const [isPending, startTransition] = useTransition()

  const handleClick = () => {
    const next = !optimisticLiked
    setOptimisticLiked(next)

    startTransition(async () => {
      try {
        await toggleLikedAlbum(albumId)
        router.refresh()
      } catch (error) {
        console.error(error)
        setOptimisticLiked(!next)
      }
    })
  }

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/10 disabled:opacity-70"
      title={optimisticLiked ? 'Удалить из любимых альбомов' : 'Добавить в любимые альбомы'}
    >
      <Heart
        size={18}
        className={optimisticLiked ? 'fill-fuchsia-500 text-fuchsia-500' : ''}
      />
      {optimisticLiked ? 'В любимых' : 'В избранное'}
    </button>
  )
}