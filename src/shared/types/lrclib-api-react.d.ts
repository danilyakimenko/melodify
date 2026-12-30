declare module '@lrclib-api/react' {
  import type { ReactNode } from 'react'

  interface LrcLibProviderProps {
    children: ReactNode
    timeoutMs?: number
    clientName?: string
  }

  export function LrcLibProvider(props: LrcLibProviderProps): JSX.Element

  interface UseSyncedLyricsParams {
    artist: string
    name: string
  }

  interface SyncedLyricLine {
    text: string
    startTime: number
  }

  interface UseSyncedLyricsResult {
    syncedLyrics: SyncedLyricLine[] | null
    loading: boolean
    error: string | null
  }

  export function useSyncedLyrics(params: UseSyncedLyricsParams): UseSyncedLyricsResult
}