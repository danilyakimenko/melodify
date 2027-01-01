'use client'

import { Heart } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { useLikedStore } from '@/src/services/liked/useLikedStore'
import { toggleLikedTrack } from '@/src/services/liked/toggleLikedTrack'
import { toast } from '@/src/shared/ui/kit/toast'
import { getTrackById } from '@/src/services/tracks/getTrackById'

interface Props {
  trackId: string
}

export const LikeTrackButton = ({ trackId }: Props) => {
  const router = useRouter()
  const isLiked = useLikedStore((s) => s.likedTracksIds.has(trackId))
  const toggleLikedTrackId = useLikedStore((s) => s.toggleLikedTrackId)
  const [isPending, startTransition] = useTransition()

  const handleClick = () => {
    toggleLikedTrackId(trackId)
    startTransition(async () => {
      try {
        await toggleLikedTrack(trackId)
        const track = await getTrackById(trackId)

        if (isLiked) {
          toast.add({
            title: `Трек ${track?.title} удален из любимых треков.`
          })
        } else {
          toast.add({
            title: `Трек ${track?.title} добавлен в любимые треки.`
          })
        }

        router.refresh()
      } catch (error) {
        console.error(error)
        toggleLikedTrackId(trackId)
      }
    })
  }

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
      aria-label={isLiked ? 'Удалить из любимых' : 'Добавить в любимые'}
      title={isLiked ? 'Удалить из любимых' : 'Добавить в любимые'}
    >
      <Heart
        size={20}
        className={isLiked ? 'fill-fuchsia-500 text-fuchsia-500' : ''}
      />
    </button>
  )
}