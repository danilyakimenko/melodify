import { Track, tracksSchema } from '@/src/shared/api/tracks'

export const getArtistById = async (id: string): Promise<Track | undefined > => {
  const response = await fetch("http://localhost:3001/tracks")

  if (!response.ok) {
    throw new Error("Не удалось загрузить трек!")
  }

  return tracksSchema.parse(await response.json()).find(track => track.id === id)
}