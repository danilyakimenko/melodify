'use client'

import { Album } from '@/src/services/albums/album'
import { Artist } from '@/src/services/artists/artist'
import Link from 'next/link'
import Image from 'next/image'
import { ListMusic } from 'lucide-react'
import { useState } from 'react'
import { TabButton } from '@/src/features/LibrarySidebar/ui/LibraryList/ui/TabButton'
import { AlbumContextMenu } from '@/src/features/AlbumContextMenu'
import { ArtistContextMenu } from '@/src/features/ArtistContextMenu'

interface Props {
  albums: Album[]
  artists: Artist[]
}

const TABS = [
  {
    label: 'Альбомы',
    key: 'albums',
  },
  {
    label: 'Плейлисты',
    key: 'playlists',
  },
  {
    label: 'Артисты',
    key: 'artists',
  },
] as const

type TabKey = typeof TABS[number]['key']

export const LibraryTabs = ({ albums, artists }: Props) => {
  const [activeTab, setActiveTab ] = useState<TabKey>('albums')

  return (
    <div className="flex flex-1 flex-col gap-3 overflow-hidden">

      {/* Фильтры */}
      <div className="flex shrink-0 flex-wrap gap-2">
        {TABS.map(({ label, key}) => (
          <TabButton isActive={activeTab === key} text={label} onClick={() => setActiveTab(key)} key={key} />
        ))}
      </div>

      {/* Список */}
      <div className="flex flex-1 flex-col gap-1 overflow-y-auto pr-1 scrollbar-thin [scrollbar-color:rgba(255,255,255,0.2)_transparent] overscroll-contain">
        {activeTab === 'albums' && albums.map((album) => (
          <AlbumContextMenu key={album.id}>
            <Link
              key={album.id}
              href={`/album/${album.id}`}
              className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white/10"
            >
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                <Image src={album.image} alt={album.title} fill className="object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                  <ListMusic size={18} className="text-white" />
                </div>
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-semibold text-white">{album.title}</span>
                <span className="truncate text-xs text-white/50">{album.year} • {album.artist}</span>
              </div>
            </Link>
          </AlbumContextMenu>
        ))}

        {activeTab === 'artists' && artists.map((artist) => (
          <ArtistContextMenu key={artist.id}>
            <Link
              key={artist.id}
              href={`/artist/${artist.id}`}
              className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white/10"
            >
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                <Image src={artist.image} alt={artist.name} fill className="object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                  <ListMusic size={18} className="text-white" />
                </div>
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-semibold text-white">{artist.name}</span>
                <span className="truncate text-xs text-white/50">{artist.country} • {artist.genres.join(' ')}</span>
              </div>
            </Link>
          </ArtistContextMenu>
        ))}
      </div>
    </div>
  )
}