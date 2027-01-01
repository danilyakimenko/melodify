'use client'

import { useEffect, useState } from 'react'
import { SyncedLyrics } from '@3sv1n/react-lyrics'
import { usePlayerStore } from '@/src/services/player/usePlayerStore'
import { PlayerTrack } from '@/src/services/player/types'

interface Props {
  track?: PlayerTrack | null
}

export const SyncedLyricsPanel = ({ track: externalTrack }: Props) => {
  const { currentTrack, currentTime } = usePlayerStore()
  const [lrc, setLrc] = useState<string | null>(null)
  const [plain, setPlain] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const track = externalTrack ?? currentTrack
  const isSameTrack = currentTrack?.id === track?.id

  const lineClass = 'text-lg md:text-xl leading-relaxed transition-colors duration-300'
  const activeClass = isSameTrack ? 'text-white font-semibold' : 'text-white/50'
  const passedClass = isSameTrack ? 'text-white/40' : 'text-white/50'
  const futureClass = isSameTrack ? 'text-white/50' : 'text-white/50'

  useEffect(() => {
    if (!track) {
      setLrc(null)
      setPlain(null)
      return
    }

    let cancelled = false
    setLoading(true)
    setError(null)
    setLrc(null)
    setPlain(null)

    const params = new URLSearchParams({
      artist: track.artist.name,
      name: track.title,
    })

    fetch(`/api/lyrics?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error('Not found')
        return res.json()
      })
      .then((data) => {
        if (cancelled) return
        setLrc(data.syncedLyrics ?? null)
        setPlain(data.plainLyrics ?? null)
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
  }, [track?.id])

  const renderContent = () => {
    if (!track) {
      return (
        <div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center">
          <p className="text-sm font-medium text-white/70">Ничего не играет</p>
          <p className="mt-1 text-xs text-white/40">
            Выберите трек, чтобы увидеть текст
          </p>
        </div>
      )
    }

    if (loading) {
      return (
        <div className="flex h-full items-center justify-center">
          <p className="text-sm text-white/40">Загрузка текста...</p>
        </div>
      )
    }

    if (error || (!lrc && !plain)) {
      return (
        <div className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center">
          <p className="text-sm font-medium text-white/70">
            Нет текста для этого трека
          </p>
        </div>
      )
    }

    if (lrc) {
      return (
        <SyncedLyrics
          lrc={lrc}
          currentTime={isSameTrack ? currentTime : 0}
          className="relative z-10 flex h-full min-h-0 flex-col gap-6 overflow-y-auto px-4 pb-4 scrollbar-thin [scrollbar-color:rgba(255,255,255,0.2)_transparent] overscroll-contain"
          lineClassName={lineClass}
          activeLineClassName={activeClass}
          passedLineClassName={passedClass}
          futureLineClassName={futureClass}
          onSeek={
            isSameTrack
              ? (time) => {
                const audio = usePlayerStore.getState().audio
                if (audio) audio.currentTime = time
              }
              : undefined
          }
        />
      )
    }

    return (
      <div className="relative z-10 flex h-full min-h-0 flex-col gap-4 overflow-y-auto px-4 pb-4 scrollbar-thin [scrollbar-color:rgba(255,255,255,0.2)_transparent] overscroll-contain">
        <p className="text-[11px] font-medium uppercase tracking-wider text-white/30">
          Без синхронизации
        </p>
        {plain!.split('\n').map((line, i) => (
          <p
            key={i}
            className="text-lg md:text-xl leading-relaxed text-white/60"
          >
            {line || '\u00A0'}
          </p>
        ))}
      </div>
    )
  }

  return (
    <div className="relative flex h-full min-h-[200px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl">
      <div className="relative z-10 flex shrink-0 items-center justify-between px-4 pt-4 pb-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
          Lyrics
        </span>
        <span className="text-[11px] font-medium tabular-nums text-white/30">
          {formatTime(isSameTrack ? currentTime : 0)}
        </span>
      </div>

      {renderContent()}
    </div>
  )
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}