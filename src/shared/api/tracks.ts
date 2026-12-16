import { z } from 'zod'

export const trackSchema = z.object({
  id: z.string(),
  title: z.string(),
  artist: z.string(),
  image: z.string(),
  audio: z.string(),
})

export const tracksSchema = z.array(trackSchema)

export type Track = z.infer<typeof trackSchema>
export type Tracks = z.infer<typeof tracksSchema>