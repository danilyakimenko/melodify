'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { createPlaylist } from '@/src/services/playlists/createPlaylist'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/src/shared/ui/kit/dialog'
import { Label } from '@/src/shared/ui/kit/label'
import { Input } from '@/src/shared/ui/kit/Input'
import { Button } from '@/src/shared/ui/kit/Button'
import { TextArea } from '@/src/shared/ui/kit/TextArea'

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    startTransition(async () => {
      try {
        await createPlaylist({ title, description })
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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-3xl border-white/10 bg-[#181818]/95 p-6 backdrop-blur-xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Новый плейлист</DialogTitle>

        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <Label htmlFor="playlist-title" className="text-sm font-medium text-white/80">
              Название
            </Label>
            <Input
              id="playlist-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Мой плейлист"
              required
              maxLength={100}
              className="rounded-xl border-white/10 bg-black/20 px-4 py-2.5 text-sm text-white placeholder-white/30 focus-visible:border-fuchsia-500/50 focus-visible:bg-black/40 focus-visible:ring-1 focus-visible:ring-fuchsia-500/50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="playlist-desc" className="text-sm font-medium text-white/80">
              Описание (необязательно)
            </Label>
            <TextArea
              id="playlist-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Для каких случаев этот плейлист?"
              maxLength={500}
              rows={3}
              className="resize-none rounded-xl border-white/10 bg-black/20 px-4 py-2.5 text-sm text-white placeholder-white/30 focus-visible:border-fuchsia-500/50 focus-visible:bg-black/40 focus-visible:ring-1 focus-visible:ring-fuchsia-500/50"
            />
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <DialogFooter className="mt-2 flex justify-end gap-3">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
              className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white/70 hover:bg-white/10"
            >
              Отмена
            </Button>
            <Button
              type="submit"
              disabled={isPending || title.trim().length === 0}
              className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-fuchsia-400"
            >
              {isPending ? 'Создание...' : 'Создать'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}