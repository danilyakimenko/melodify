'use client'

import { useEffect, useState } from 'react'
import { SyncedLyrics } from '@3sv1n/react-lyrics'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'

export const SyncedLyricsPanel = () => {
  const { currentTrack, currentTime } = usePlayerStore()
  const [lrc, setLrc] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!currentTrack) {
      setLrc(null)
      return
    }

    let cancelled = false
    setLoading(true)
    setError(null)

    const params = new URLSearchParams({
      artist: currentTrack.artist.name,
      name: currentTrack.title,
    })

    fetch(`/api/lyrics?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error('Not found')
        return res.json()
      })
      .then((data) => {
        if (!cancelled) setLrc(data.syncedLyrics ?? null)
      })
      .catch(() => {
        if (!cancelled) setError('Не удалось загрузить текст')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [currentTrack?.id])

  if (!currentTrack) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
        <p className="text-sm font-medium text-white/70">Ничего не играет</p>
        <p className="mt-1 text-xs text-white/40">Выберите трек, чтобы увидеть текст</p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p className="text-sm text-white/40">Загрузка текста...</p>
      </div>
    )
  }

  if (error || !lrc) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p className="text-sm text-white/40">Нет синхронизированного текста</p>
      </div>
    )
  }


  return (
    <SyncedLyrics
      lrc={lrc}
      currentTime={currentTime}
      className="flex flex-1 flex-col gap-3 overflow-y-auto rounded-2xl border border-white/10 bg-[#0f3a45]/60 p-4 backdrop-blur-md"
      lineClassName="text-base leading-snug transition-colors"
      activeLineClassName="text-white font-semibold"
      passedLineClassName="text-white/40"
      futureLineClassName="text-white/50"
      onSeek={(time) => {
        const audio = usePlayerStore.getState().audio
        if (audio) audio.currentTime = time
      }}
    />
  )
}