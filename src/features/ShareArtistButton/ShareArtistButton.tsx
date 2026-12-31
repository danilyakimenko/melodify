'use client'

import { toast } from '@/src/shared/ui/kit/toast'
import { Share2 } from 'lucide-react'

export const ShareArtistButton = ({ artistId }: { artistId: string}) => {
  const handleShareArtist = async () => {
    await navigator.clipboard.writeText(`http://localhost:3000/artist/${artistId}`)
    toast.add({
      title: "Текст скопирован в буфер обмена"
    })
  }

  return (
    <button
      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
      onClick={handleShareArtist}
    >
      <Share2 size={18} />
    </button>
  )
}