'use client'

import { MicVocal } from 'lucide-react'
import { CardSwiper } from '@/src/features/CardSwiper'
import { ArtistCard } from '@/src/features/ArtistCard'
import { Artist } from '@prisma/client'

export const ArtistSwiper = ({ artists, hideHeader = false }: { artists: Artist[], hideHeader?: boolean }) => (
  <CardSwiper
    title="Артисты"
    hideHeader={hideHeader}
    icon={MicVocal}
    items={artists}
    getKey={(artist) => artist.id}
    renderItem={(artist) => <ArtistCard artist={artist} variant="card" />}
  />
)