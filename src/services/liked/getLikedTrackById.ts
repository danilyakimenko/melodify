import { likedTracksSchema, type LikedTrack } from '@/src/services/liked/likedTracks'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001'

export const getLikedTrackById = async (
  trackId: string
): Promise<LikedTrack | null> => {
  const res = await fetch(`${API_URL}/likedTracks`)
  if (!res.ok) {
    throw new Error(`Не удалось загрузить любимые треки: ${res.status}`)
  }
  const items = likedTracksSchema.parse(await res.json())

  return items.find(item => item.trackId === trackId) ?? null
}