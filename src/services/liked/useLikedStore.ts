import { create } from 'zustand'

interface LikedState {
  likedTracksIds: Set<string>
  likedAlbumsIds: Set<string>
  likedArtistsIds: Set<string>

  setLikedTracksIds: (ids: string[]) => void
  setLikedAlbumsIds: (ids: string[]) => void
  setLikedArtistsIds: (ids: string[]) => void

  addLikedTrackId: (id: string) => void
  removeLikedTrackId: (id: string) => void
  toggleLikedTrackId: (id: string) => void

  addLikedAlbumId: (id: string) => void
  removeLikedAlbumId: (id: string) => void
  toggleLikedAlbumId: (id: string) => void

  addLikedArtistId: (id: string) => void
  removeLikedArtistId: (id: string) => void
  toggleLikedArtistId: (id: string) => void

  isTrackLiked: (id: string) => boolean
  isAlbumLiked: (id: string) => boolean
  isArtistLiked: (id: string) => boolean
}

export const useLikedStore = create<LikedState>((set, get) => ({
  likedTracksIds: new Set(),
  likedAlbumsIds: new Set(),
  likedArtistsIds: new Set(),

  setLikedTracksIds: (ids) => set({ likedTracksIds: new Set(ids) }),
  setLikedAlbumsIds: (ids) => set({ likedAlbumsIds: new Set(ids) }),
  setLikedArtistsIds: (ids) => set({ likedArtistsIds: new Set(ids) }),

  addLikedTrackId: (id) =>
    set((state) => {
      const next = new Set(state.likedTracksIds)
      next.add(id)
      return { likedTracksIds: next }
    }),
  removeLikedTrackId: (id) =>
    set((state) => {
      const next = new Set(state.likedTracksIds)
      next.delete(id)
      return { likedTracksIds: next }
    }),
  toggleLikedTrackId: (id) => {
    const { likedTracksIds } = get()
    if (likedTracksIds.has(id)) {
      get().removeLikedTrackId(id)
    } else {
      get().addLikedTrackId(id)
    }
  },

  addLikedAlbumId: (id) =>
    set((state) => {
      const next = new Set(state.likedAlbumsIds)
      next.add(id)
      return { likedAlbumsIds: next }
    }),
  removeLikedAlbumId: (id) =>
    set((state) => {
      const next = new Set(state.likedAlbumsIds)
      next.delete(id)
      return { likedAlbumsIds: next }
    }),
  toggleLikedAlbumId: (id) => {
    const { likedAlbumsIds } = get()
    if (likedAlbumsIds.has(id)) {
      get().removeLikedAlbumId(id)
    } else {
      get().addLikedAlbumId(id)
    }
  },

  addLikedArtistId: (id) =>
    set((state) => {
      const next = new Set(state.likedArtistsIds)
      next.add(id)
      return { likedArtistsIds: next }
    }),
  removeLikedArtistId: (id) =>
    set((state) => {
      const next = new Set(state.likedArtistsIds)
      next.delete(id)
      return { likedArtistsIds: next }
    }),
  toggleLikedArtistId: (id) => {
    const { likedArtistsIds } = get()
    if (likedArtistsIds.has(id)) {
      get().removeLikedArtistId(id)
    } else {
      get().addLikedArtistId(id)
    }
  },

  isTrackLiked: (id) => get().likedTracksIds.has(id),
  isAlbumLiked: (id) => get().likedAlbumsIds.has(id),
  isArtistLiked: (id) => get().likedArtistsIds.has(id),
}))