'use client'
import { useState } from 'react'
import { Plus } from 'lucide-react'
import { AddToPlaylistModal } from '@/src/features/AddToPlaylistModal'

export const AddTrackToPlaylistButton = ({ trackId }: { trackId: string }) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        title="Добавить в плейлист"
      >
        <Plus size={20} />
      </button>
      <AddToPlaylistModal trackId={trackId} open={open} onOpenChange={setOpen} />
    </>
  )
}