import { Track, tracksSchema } from '@/src/services/tracks/tracks'

export const getTrackById = async (id: string): Promise<Track | undefined > => {
  const response = await fetch("http://localhost:3001/tracks")

  if (!response.ok) {
    throw new Error("Не удалось загрузить трек!")
  }

  return tracksSchema.parse(await response.json()).find(track => track.id === id)
}