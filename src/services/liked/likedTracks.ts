import { z } from 'zod'
import { trackSchema } from '@/src/services/tracks/tracks'

export const likedTrackSchema = trackSchema.extend({
  trackId: z.string(),
  id: z.string(),
})

export const likedTracksSchema = z.array(likedTrackSchema)

export type LikedTrack = z.infer<typeof likedTrackSchema>
export type LikedTracks = z.infer<typeof likedTracksSchema>