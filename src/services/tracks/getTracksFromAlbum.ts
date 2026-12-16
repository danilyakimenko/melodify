import { tracksSchema } from '@/src/services/tracks/tracks'

export const getTracksFromAlbum = async (albumId: string) => {
  const response = await fetch("http://localhost:3001/tracks")

  if (!response.ok) throw new Error('Не удалось загрузить треки из альбома')

  return tracksSchema.parse(await response.json()).filter(track => track.albumId === albumId)
}