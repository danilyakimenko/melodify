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
  socials: z.array(z.object({
    name: z.string(),
    url: z.url(),
  })),
  monthlyListeners: z.number(),
  followers: z.number(),
})

export const artistsSchema = z.array(artistSchema)

export type Artist = z.infer<typeof artistSchema>
export type Artists = z.infer<typeof artistsSchema>