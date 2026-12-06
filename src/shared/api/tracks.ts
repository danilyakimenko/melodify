import { z } from 'zod'

const trackSchema = z.object({
  id: z.string(),
  title: z.string(),
  author: z.string(),
  image: z.string(),
  audio: z.string(),
})

export const tracksSchema = z.array(trackSchema)