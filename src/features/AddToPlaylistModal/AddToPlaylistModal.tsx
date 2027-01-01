'use client'

import { useEffect, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/src/shared/ui/kit/dialog'
import { getUserPlaylistsForSelect } from '@/src/services/playlists/getUserPlaylistsForSelect'
import { addTrackToPlaylist } from '@/src/services/playlists/addTrackToPlaylist'
import { toast } from '@/src/shared/ui/kit/toast'
import { getTrackById } from '@/src/services/tracks/getTrackById'
import { getPlaylistById } from '@/src/services/playlists/getPlaylistById'
import Image from 'next/image'

interface Props {
  trackId: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

export const AddToPlaylistModal = ({ trackId, open, onOpenChange }: Props) => {
  const router = useRouter()
  const [playlists, setPlaylists] = useState<{ id: string; title: string; coverImage: string | null; }[] | null>(null)
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    if (!open) return
    let cancelled = false
    getUserPlaylistsForSelect().then((data) => {
      if (!cancelled) setPlaylists(data)
    })
    return () => { cancelled = true }
  }, [open])

  const handleAdd = (playlistId: string) => {
    startTransition(async () => {
      try {
        const track = await getTrackById(trackId)

        if (!track) throw new Error('Трек не найден')

        const playlist = await getPlaylistById(playlistId)

        if (!playlist) throw new Error('Плейлист не найден')

        await addTrackToPlaylist(playlistId, trackId)
        toast.add({
          title: `Трек ${track.title} добавлен в плейлист ${playlist.title}`
        })
        onOpenChange(false)
        router.refresh()
      } catch (err) {
        console.error(err)
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm rounded-3xl border border-white/10 bg-[#181818]/95 p-6 shadow-2xl backdrop-blur-xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-white">Добавить в плейлист</DialogTitle>
          <DialogDescription className="text-sm text-white/50">
            Выберите плейлист, в который хотите добавить трек
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2">
          {playlists === null ? (
            <p className="text-sm text-white/50">Загрузка...</p>
          ) : playlists.length === 0 ? (
            <p className="text-sm text-white/50">
              У вас пока нет плейлистов. Создайте первый в библиотеке.
            </p>
          ) : (
            <div className="flex max-h-80 flex-col gap-1 overflow-y-auto pr-1">
              {playlists.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  disabled={isPending}
                  onClick={() => handleAdd(p.id)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-white transition-colors hover:bg-white/10 disabled:opacity-50"
                >
                  <Image
                    className="rounded-md object-cover"
                    src={p.coverImage ?? `/images/Default_Track.jpg`}
                    width={48}
                    height={48}
                    alt={p.title}
                  />
                  <span className="truncate">{p.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}