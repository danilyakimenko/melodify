// src/shared/api/likedTracks.ts
import { z } from 'zod'
import { trackSchema, type Track } from '@/src/shared/api/tracks'

export const likedTrackSchema = z.object({
  id: z.string(),
  track: trackSchema,
})

export const likedTracksSchema = z.array(likedTrackSchema)

export type LikedTrack = z.infer<typeof likedTrackSchema>
export type LikedTracks = z.infer<typeof likedTracksSchema>