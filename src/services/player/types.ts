import { Artist, Track } from '@prisma/client'

export type PlayerTrack = Pick<Track, 'id' | 'title' | 'audio' | 'image' | 'artistId' | 'canvasUrl' | 'youtubeVideoId'> & {
  artist: Pick<
    Artist,
    'name' | 'image' | 'country' | 'genres' | 'bio' | 'monthlyListeners' | 'followers'
  >
}