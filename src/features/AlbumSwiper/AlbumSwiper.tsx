'use client'

import { GalleryVerticalEnd } from 'lucide-react'
import { CardSwiper } from '@/src/features/CardSwiper'

import { AlbumCard } from '@/src/features/AlbumCard'
import { Album } from '@prisma/client'

export const AlbumSwiper = ({ albums }: { albums: Album[] }) => (
  <CardSwiper
    title="Альбомы"
    icon={GalleryVerticalEnd}
    items={albums}
    getKey={(album) => album.id}
    renderItem={(album) => <AlbumCard album={album} variant="card" />}
  />
)