import { Artist, artistsSchema } from '@/src/services/artists/artist'

export const getArtistById = async (id: string): Promise<Artist | undefined > => {
  const response = await fetch("http://localhost:3001/artists")

  if (!response.ok) {
    throw new Error("Не удалось загрузить артиста!")
  }

  return artistsSchema.parse(await response.json()).find(artist => artist.id === id)
}