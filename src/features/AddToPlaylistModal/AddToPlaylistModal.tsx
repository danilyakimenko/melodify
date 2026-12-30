'use client'

import { useEffect, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { X, ListMusic } from 'lucide-react'
import { getUserPlaylistsForSelect } from '@/src/services/playlists/getUserPlaylistsForSelect'
import { addTrackToPlaylist } from '@/src/services/playlists/addTrackToPlaylist'

interface Props {
  trackId: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

export const AddToPlaylistModal = ({ trackId, open, onOpenChange }: Props) => {
  const router = useRouter()
  const [playlists, setPlaylists] = useState<{ id: string; title: string }[] | null>(null)
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    if (!open) return
    let cancelled = false
    getUserPlaylistsForSelect().then((data) => {
      if (!cancelled) setPlaylists(data)
    })
    return () => { cancelled = true }
  }, [open])

  if (!open) return null

  const handleAdd = (playlistId: string) => {
    startTransition(async () => {
      try {
        await addTrackToPlaylist(playlistId, trackId)
        onOpenChange(false)
        router.refresh()
      } catch (err) {
        console.error(err)
      }
    })
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onClick={() => onOpenChange(false)}>
      <div
        className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#181818]/95 p-6 shadow-2xl backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">Добавить в плейлист</h2>
          <button type="button" onClick={() => onOpenChange(false)} className="text-white/50 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {playlists === null ? (
          <p className="text-sm text-white/50">Загрузка...</p>
        ) : playlists.length === 0 ? (
          <p className="text-sm text-white/50">У вас пока нет плейлистов. Создайте первый в библиотеке.</p>
        ) : (
          <div className="flex max-h-80 flex-col gap-1 overflow-y-auto">
            {playlists.map((p) => (
              <button
                key={p.id}
                type="button"
                disabled={isPending}
                onClick={() => handleAdd(p.id)}
                className="flex items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-white transition-colors hover:bg-white/10 disabled:opacity-50"
              >
                <ListMusic size={18} className="text-white/50" />
                <span className="truncate">{p.title}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}