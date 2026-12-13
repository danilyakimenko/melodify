import { Track } from '@/src/shared/api/tracks';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

export type LikedTrack = {
  id: string;
  track: Track;
};

export const getLikedTrackById = async (
  trackId: string
): Promise<LikedTrack | null> => {
  const res = await fetch(`${API_URL}/likedTracks?track.id=${trackId}`);
  if (!res.ok) {
    throw new Error(`Не удалось проверить любимые треки: ${res.status}`);
  }
  const items: LikedTrack[] = await res.json();
  return items[0] ?? null;
};