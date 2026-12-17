'use client'

import { MicVocal } from 'lucide-react'
import { CardSwiper } from '@/src/features/CardSwiper'
import { ArtistCard } from '@/src/features/ArtistCard'
import { Artist } from '@/src/services/artists/artist'

export const ArtistSwiper = ({ artists }: { artists: Artist[] }) => (
  <CardSwiper
    title="Артисты"
    icon={MicVocal}
    items={artists}
    getKey={(artist) => artist.id}
    renderItem={(artist) => <ArtistCard artist={artist} variant="card" />}
  />
)