import { Artists, artistsSchema } from '@/src/services/artists/artist'

export const getArtists = async (): Promise<Artists> => {
  const response = await fetch("http://localhost:3001/artists")

  if (!response.ok) {
    throw new Error("Не удалось загрузить артистов!")
  }

  return artistsSchema.parse(await response.json())
}