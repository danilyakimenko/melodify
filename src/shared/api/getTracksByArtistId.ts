import { tracksSchema } from '@/src/shared/api/tracks'

export const getTracksByArtistId = async (artistId: string) => {
  const response = await fetch("http://localhost:3001/tracks")

  if (!response.ok) throw new Error('Не удалось загрузить треки артиста')

  const tracks = tracksSchema.parse(await response.json())

  return tracks.filter(track => track.artistId === artistId)
}