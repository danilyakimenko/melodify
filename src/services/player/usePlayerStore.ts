import { create } from 'zustand'
import { PlayerTrack } from '@/src/services/player/types'


interface PlayerState {
  tracks: PlayerTrack[]
  currentTrack: PlayerTrack | null
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  isShuffle: boolean


  initPlayer: (tracks: PlayerTrack[]) => void
  playTrack: (track: PlayerTrack) => void
  playRandomTrack: (shouldPlay?: boolean) => void
  playTrackByDirection: (direction: 'next' | 'prev') => void
  togglePlayPause: () => void
  setCurrentTime: (time: number) => void
  setDuration: (duration: number) => void
  setIsPlaying: (isPlaying: boolean) => void
  setVolume: (volume: number) => void
  toggleShuffle: () => void
  toggleMute: () => void
  playPlaylist: (tracks: PlayerTrack[]) => void


  audio: HTMLAudioElement | null
  setAudio: (audio: HTMLAudioElement) => void
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  tracks: [],
  currentTrack: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.1,
  isShuffle: false,
  audio: null,

  setAudio: (audio) => {
    // При появлении аудио-элемента сразу применяем к нему громкость
    audio.volume = get().volume
    set({ audio })

    // Если случайный трек уже выбран, но src не установлен — ставим его
    const { currentTrack } = get()
    if (currentTrack && !audio.src) {
      audio.src = currentTrack.audio
    }
  },

  initPlayer: (tracks) => {
    set({ tracks })

    if (tracks.length > 0 && !get().currentTrack) {
      const randomTrack = tracks[Math.floor(Math.random() * tracks.length)]
      set({ currentTrack: randomTrack })

      const { audio, volume } = get()
      if (audio) {
        audio.src = randomTrack.audio
        audio.volume = volume
      }
    }
  },

  playTrack: (track) => {
    const { audio, currentTrack } = get()
    if (!audio) return

    // Если кликнули на текущий трек
    if (currentTrack?.id === track.id) {
      // Проверяем, совпадает ли src. Если нет — это значит, что аудио "пустое" (например, после инициализации)
      if (!audio.src || !audio.src.includes(track.audio)) {
        audio.src = track.audio
        audio.play().catch(console.error)
        set({ isPlaying: true })
        return
      }

      // Если src совпадает — стандартное переключение play/pause
      if (audio.paused) {
        audio.play().catch(console.error)
        set({ isPlaying: true })
      } else {
        audio.pause()
        set({ isPlaying: false })
      }
      return
    }

    // Клик по новому треку
    set({ currentTrack: track, currentTime: 0, duration: 0 })
    audio.src = track.audio
    audio.play().catch(console.error)
    set({ isPlaying: true })
  },

  playRandomTrack: (shouldPlay) => {
    const { tracks, audio } = get()
    if (!audio || tracks.length === 0) return

    const randomTrack = tracks[Math.floor(Math.random() * tracks.length)]
    set({ currentTrack: randomTrack, currentTime: 0 })
    audio.src = randomTrack.audio

    if (shouldPlay) {
      audio.play().catch(console.error)
      set({ isPlaying: true })
    }
  },

  playTrackByDirection: (direction) => {
    const { tracks, currentTrack, audio } = get()
    if (!audio || !currentTrack || tracks.length === 0) return

    const currentIndex = tracks.findIndex(t => t.id === currentTrack.id)
    let nextIndex

    if (direction === 'next') {
      nextIndex = currentIndex === tracks.length - 1 ? 0 : currentIndex + 1
    } else {
      nextIndex = currentIndex === 0 ? tracks.length - 1 : currentIndex - 1
    }

    const nextTrack = tracks[nextIndex]
    set({ currentTrack: nextTrack, currentTime: 0 })
    audio.src = nextTrack.audio
    audio.play().catch(console.error)
    set({ isPlaying: true })
  },

  togglePlayPause: () => {
    const { audio, currentTrack, isPlaying } = get()
    if (!audio || !currentTrack) return

    // Проверка на случай, если src пустой (страховка)
    if (!audio.src) {
      audio.src = currentTrack.audio
    }

    if (isPlaying) {
      audio.pause()
      set({ isPlaying: false })
    } else {
      audio.play().catch(console.error)
      set({ isPlaying: true })
    }
  },

  setCurrentTime: (time) => set({ currentTime: time }),
  setDuration: (duration) => set({ duration }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),

  setVolume: (volume) => {
    const { audio } = get()
    if (audio) audio.volume = volume
    set({ volume })
  },

  toggleShuffle: () => set((state) => ({ isShuffle: !state.isShuffle })),

  toggleMute: () => {
    const { volume, audio } = get()
    if (volume > 0) {
      set({ volume: 0 })
      if (audio) audio.volume = 0
    } else {
      const newVol = 0.5
      set({ volume: newVol })
      if (audio) audio.volume = newVol
    }
  },

  playPlaylist: (tracks: PlayerTrack[]) => {
    const { audio, currentTrack, tracks: currentQueue } = get()
    if (!audio || tracks.length === 0) return

    const firstTrack = tracks[0]

    // Проверяем, что очередь та же (например, по первому треку; можно по набору id или albumId)
    const sameQueue =
      currentQueue.length === tracks.length &&
      currentQueue[0]?.id === tracks[0]?.id

    if (sameQueue && currentTrack?.id === firstTrack.id) {
      // Та же очередь/трек — переключаем play/pause без смены src
      if (audio.paused) {
        audio.play().catch(console.error)
        set({ isPlaying: true })
      } else {
        audio.pause()
        set({ isPlaying: false })
      }
      return
    }

    // Новая очередь — устанавливаем и запускаем с первого трека
    set({ tracks, currentTrack: firstTrack, currentTime: 0, duration: 0 })
    audio.src = firstTrack.audio
    audio.play().catch(console.error)
    set({ isPlaying: true })
  }
}))