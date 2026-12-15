import { create } from 'zustand'
import { Track } from '@/src/shared/api/tracks'

interface LikedState {
  likedTracks: Track[]
  isLoading: boolean
  error: string | null

  fetchLikedTracks: () => Promise<void>
  addLikedTrack: (track: Track) => Promise<void>
  removeLikedTrack: (id: string) => Promise<void>
  isTrackLiked: (id: string) => boolean
}

export const useLikedStore = create<LikedState>((set, get) => ({
  likedTracks: [],
  isLoading: false,
  error: null,

  fetchLikedTracks: async () => {
    set({ isLoading: true, error: null })

    try {
      const response = await fetch('http://localhost:3001/likedTracks')
      if (!response.ok) throw new Error('Не удалось загрузить любимые треки')

      const data = await response.json()
      set({ likedTracks: data, isLoading: false})
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false})
    }
  },

  addLikedTrack: async (track: Track) => {
    const isAlreadyLiked = get().likedTracks.some(t => t.id === track.id)
    if (isAlreadyLiked) return
    set(state => ({ likedTracks: [...state.likedTracks, track] }))

    try {
      const response = await fetch('http://localhost:3001/likedTracks', {
        method: "POST",
        headers: { 'Content-Tyoe': 'application/json' },
        body: JSON.stringify(track)
      })
      if (!response.ok) throw new Error('Не удалось добавить трек в любимое')
    } catch (error) {
        set(state => ({
          likedTracks: state.likedTracks.filter(t => t.id !== track.id),
          error: (error as Error).message
        }))
    }
  },

  removeLikedTrack: async (id: string) => {
    set(state => ({
      likedTracks: state.likedTracks.filter(t => t.id !== id)
    }))

    try {
      const response = await fetch(`http://localhost:3001/likedTracks/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) throw new Error('Не удалось удалить трек из любимых')
    } catch(error) {
      set({ error: (error as Error).message})
      await get().fetchLikedTracks()
    }
},
  isTrackLiked: (id: string) => {
    return get().likedTracks.some(t => t.id === id)
  }
}))