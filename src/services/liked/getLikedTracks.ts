import { LikedTracks, likedTracksSchema } from '@/src/services/liked/likedTracks'

export const getLikedTracks = async (): Promise<LikedTracks> => {
  const response = await fetch("http://localhost:3001/likedTracks")

  if (!response.ok) {
    throw new Error("Не удалось загрузить любимые треки!")
  }

  return likedTracksSchema.parse(await response.json())
}