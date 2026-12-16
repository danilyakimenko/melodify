import { z } from 'zod'

export const trackSchema = z.object({
  id: z.string(),
  title: z.string(),
  artist: z.string(),
  artistId: z.string(),
  album: z.string(),
  albumId: z.string(),
  listeners: z.number(),
  duration: z.string(), // формат "m:ss"
  image: z.string(),
  audio: z.string(),
})

export const tracksSchema = z.array(trackSchema)

export type Track = z.infer<typeof trackSchema>
export type Tracks = z.infer<typeof tracksSchema>