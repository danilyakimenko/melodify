import { Track } from '@/src/services/tracks/tracks'
import { getLikedTrackById} from './getLikedTrackById'
import { LikedTrack } from '@/src/services/liked/likedTracks'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';1

export const addTrackToLiked = async (track: Track): Promise<LikedTrack> => {
  const existing = await getLikedTrackById(track.id);

  if (existing) {
    return existing;
  }

  const res = await fetch(`${API_URL}/likedTracks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ track }),
  });

  if (!res.ok) {
    throw new Error(`Не удалось добавить трек в любимые: ${res.status} ${res.statusText}`);
  }

  return res.json();
};