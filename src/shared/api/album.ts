import { z } from 'zod'

export const albumSchema = z.object({
  id: z.string(),
  title: z.string(),
  artist: z.string(),
  artistId: z.string(),
  image: z.string(),
  year: z.number(),
  tracksCount: z.number(),
  description: z.string(),
})

export const albumsSchema = z.array(albumSchema)

export type Album = z.infer<typeof albumSchema>
export type Albums = z.infer<typeof albumsSchema>