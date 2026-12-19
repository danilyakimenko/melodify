export type PlayerTrack = {
  id: string
  title: string
  audio: string
  image: string | null
  artistId: string
  artist: { name: string }
}