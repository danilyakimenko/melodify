import { create } from 'zustand'
import { Track } from '@/src/services/tracks/tracks'

interface LikedTrack extends Track {
  trackId: string
}

interface LikedState {
  likedTracks: LikedTrack[]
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
    const isAlreadyLiked = get().likedTracks.some(t => t.trackId === track.id)
    if (isAlreadyLiked) return

    const { id, ...rest } = track
    const body: Omit<LikedTrack, 'id'> = {
      ...rest,
      trackId: id
    }
    const tempId = `temp-${Date.now()}`
    set(state => ({
      likedTracks: [...state.likedTracks, { ...body, id: tempId }]}
    ))

    try {
      const response = await fetch('http://localhost:3001/likedTracks', {
        method: "POST",
        headers: { 'Content-Tyoe': 'application/json' },
        body: JSON.stringify({ ...track, trackId: track.id})
      })
      if (!response.ok) throw new Error('Не удалось добавить трек в любимое')

      const created: LikedTrack = await response.json()

      set(state => ({
        likedTracks: state.likedTracks.map(t =>
          t.id === tempId ? created : t
        )
      }))
    } catch (error) {
        set(state => ({
          likedTracks: state.likedTracks.filter(t => t.id !== tempId),
          error: (error as Error).message
        }))
    }
  },

  removeLikedTrack: async (trackId: string) => {
    const likedEntry = get().likedTracks.find(t => t.trackId === trackId)
    if (!likedEntry) return

    set(state => ({
      likedTracks: state.likedTracks.filter(t => t.id !== likedEntry.id)
    }))

    try {
      const response = await fetch(`http://localhost:3001/likedTracks/${likedEntry.id}`, {
        method: 'DELETE'
      })

      if (!response.ok) throw new Error('Не удалось удалить трек из любимых')
    } catch(error) {
      set({ error: (error as Error).message})
      await get().fetchLikedTracks()
    }
},
  isTrackLiked: (trackId: string) => {
    return get().likedTracks.some(t => t.trackId === trackId)
  }
}))