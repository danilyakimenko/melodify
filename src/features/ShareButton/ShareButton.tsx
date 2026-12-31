'use client'

import { toast } from '@/src/shared/ui/kit/toast'
import { Share2 } from 'lucide-react'

type Props =
  | { artistId: string; albumId?: never; trackId?: never }
  | { albumId: string; artistId?: never; trackId?: never }
  | { trackId: string; artistId?: never; albumId?: never }

export const ShareButton = (props: Props) => {
  const handleShare = async () => {
    let url = ''

    if ('artistId' in props) {
      url = `http://localhost:3000/artist/${props.artistId}`
    } else if ('albumId' in props) {
      url = `http://localhost:3000/album/${props.albumId}`
    } else {
      url = `http://localhost:3000/track/${props.trackId}`
    }

    await navigator.clipboard.writeText(url)
    toast.add({ title: 'Текст скопирован в буфер обмена' })
  }

  return (
    <button
      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
      onClick={handleShare}
    >
      <Share2 size={18} />
    </button>
  )
}