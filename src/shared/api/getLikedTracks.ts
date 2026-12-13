import { Tracks, tracksSchema } from '@/src/shared/api/tracks'

export const getLikedTracks = async (): Promise<Tracks> => {
  const response = await fetch("http://localhost:3001/likedTracks")

  if (!response.ok) {
    throw new Error("Не удалось загрузить любимые треки!")
  }

  return tracksSchema.parse(await response.json())
}