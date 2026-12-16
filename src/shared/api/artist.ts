import { z } from 'zod'

export const artistSchema = z.object({
  id: z.string(),
  name: z.string(),
  image: z.string(),
  bio: z.string(),
  genres: z.array(z.string()),
  country: z.string(),
  members: z.array(z.string()),
  website: z.string(),
  socials: z.object({
    x: z.string().url().optional(),
    soundcloud: z.string().url().optional(),
    youtube: z.string().url().optional(),
    instagram: z.string().url().optional(),
  }),
  monthlyListeners: z.number(),
  followers: z.number(),
})

export const artistsSchema = z.array(artistSchema)

export type Artist = z.infer<typeof artistSchema>
export type Artists = z.infer<typeof artistsSchema>