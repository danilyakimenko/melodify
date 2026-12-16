import { Tracks, tracksSchema } from '@/src/services/tracks/tracks'

export const getTracks = async (): Promise<Tracks> => {
  const response = await fetch("http://localhost:3001/tracks")

  if (!response.ok) {
    throw new Error("Не удалось загрузить треки!")
  }

  return tracksSchema.parse(await response.json())
}