'use client'

import { Share2 } from 'lucide-react'
import { toast } from '@/src/shared/ui/kit/toast'

export const ShareTrackButton = ({ trackId }: { trackId: string}) => {
  const handleClick = async () => {
    await navigator.clipboard.writeText(`http://localhost:3000/track/${trackId}`)
    toast.add({
      title: "Текст скопирован в буфер обмена"
    })
  }
  return (
    <button
      className='flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white'
      title="Поделиться"
      onClick={handleClick}
    >
      <Share2 size={20} />
    </button>
  )
}