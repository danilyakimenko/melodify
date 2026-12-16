import { Albums, albumsSchema } from '@/src/services/albums/album'

export const getAlbums = async (): Promise<Albums> => {
  const response = await fetch("http://localhost:3001/albums")

  if (!response.ok) {
    throw new Error("Не удалось загрузить альбомы!")
  }

  return albumsSchema.parse(await response.json())
}