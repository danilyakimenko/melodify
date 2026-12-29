'use client'

import { GalleryVerticalEnd } from 'lucide-react'
import { CardSwiper } from '@/src/features/CardSwiper'
import { AlbumCard } from '@/src/features/AlbumCard'
import { Album } from '@prisma/client'

interface Props {
  albums: Album[]
  hideHeader?: boolean
}

export const AlbumSwiper = ({ albums, hideHeader = false }:Props ) => (
  <CardSwiper
    title="Альбомы"
    hideHeader={hideHeader}
    icon={GalleryVerticalEnd}
    items={albums}
    getKey={(album) => album.id}
    renderItem={(album) => <AlbumCard album={album} variant="card" />}
  />
)