'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { X } from 'lucide-react'
import { createPlaylist } from '@/src/services/playlists/createPlaylist'
import { cn } from '@/src/shared/lib/utils'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export const CreatePlaylistModal = ({ open, onOpenChange }: Props) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState<string | null>(null)

  if (!open) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    startTransition(async () => {
      try {
        const playlist = await createPlaylist({ title, description })
        onOpenChange(false)
        setTitle('')
        setDescription('')
        router.refresh()
        // можно сразу перейти на страницу плейлиста:
        // router.push(`/playlist/${playlist.id}`)
      } catch (err) {
        console.error(err)
        setError('Не удалось создать плейлист')
      }
    })
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onClick={() => onOpenChange(false)}>
      <div
        className="w-full max-w-md rounded-3xl border border-white/10 bg-[#181818]/95 p-6 shadow-2xl backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Новый плейлист</h2>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="text-white/50 hover:text-white transition-colors"
            aria-label="Закрыть"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-white/80" htmlFor="playlist-title">
              Название
            </label>
            <input
              id="playlist-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Мой плейлист"
              required
              maxLength={100}
              className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-fuchsia-500/50 focus:bg-black/40 focus:ring-1 focus:ring-fuchsia-500/50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-white/80" htmlFor="playlist-desc">
              Описание (необязательно)
            </label>
            <textarea
              id="playlist-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Для каких случаев этот плейлист?"
              maxLength={500}
              rows={3}
              className="w-full resize-none rounded-xl border border-white/10 bg-black/20 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-fuchsia-500/50 focus:bg-black/40 focus:ring-1 focus:ring-fuchsia-500/50"
            />
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <div className="mt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white/70 transition-colors hover:bg-white/10"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={isPending || title.trim().length === 0}
              className={cn(
                'rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all hover:bg-fuchsia-400 disabled:opacity-50'
              )}
            >
              {isPending ? 'Создание...' : 'Создать'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}