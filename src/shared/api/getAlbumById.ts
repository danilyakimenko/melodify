import { Album, albumsSchema } from '@/src/shared/api/album'

export const getAlbumById = async (id: string): Promise<Album | undefined > => {
  const response = await fetch("http://localhost:3001/albums")

  if (!response.ok) throw new Error('Не удалось загрузить альбом')

  return albumsSchema.parse(await response.json()).find(album => album.id === id)
}