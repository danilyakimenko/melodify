'use client'

import { useMemo, useState } from 'react'
import { TabButton } from '@/src/features/LibrarySidebar/ui/LibraryList/ui/TabButton'
import { ArtistCard } from '@/src/features/ArtistCard'
import { AlbumCard } from '@/src/features/AlbumCard'
import { PlaylistCard } from '@/src/features/PlaylistCard'

export type AlbumTabItem = {
  id: string
  title: string
  image: string | null
  year: number | null
  artist: { name: string }
  artistId: string
}

export type ArtistTabItem = {
  id: string
  name: string
  image: string | null
  country: string | null
  genres: string[]
}

export type PlaylistTabItem = {
  id: string
  title: string
  image: string | null
  authorId: string
  author: { name: string }
  tracksCount: number
  isLikedSongs?: boolean
}

interface Props {
  albums: AlbumTabItem[]
  artists: ArtistTabItem[]
  playlists: PlaylistTabItem[]
}

type LibraryItem =
  | { type: 'album'; data: AlbumTabItem }
  | { type: 'artist'; data: ArtistTabItem }
  | { type: 'playlist'; data: PlaylistTabItem }

const TABS = [
  { label: 'Все', key: 'all' },
  { label: 'Альбомы', key: 'albums' },
  { label: 'Плейлисты', key: 'playlists' },
  { label: 'Артисты', key: 'artists' },
] as const

type TabKey = typeof TABS[number]['key']

export const LibraryTabs = ({ albums, artists, playlists }: Props) => {
  const [activeTab, setActiveTab] = useState<TabKey>('all')

  const likedPlaylist = playlists.find((p) => p.isLikedSongs)
  const otherPlaylists = playlists.filter((p) => !p.isLikedSongs)

  const allItems = useMemo(() => {
    const items: LibraryItem[] = [
      ...albums.map((album) => ({ type: 'album' as const, data: album })),
      ...artists.map((artist) => ({ type: 'artist' as const, data: artist })),
      ...otherPlaylists.map((playlist) => ({ type: 'playlist' as const, data: playlist })),
    ]
    return items.sort((a, b) => {
      const nameA =
        a.type === 'album'
          ? a.data.title
          : a.type === 'artist'
            ? a.data.name
            : a.data.title
      const nameB =
        b.type === 'album'
          ? b.data.title
          : b.type === 'artist'
            ? b.data.name
            : b.data.title
      return nameA.localeCompare(nameB)
    })
  }, [albums, artists, otherPlaylists])

  return (
    <div className="flex flex-1 flex-col gap-3 overflow-hidden">

      {/* Фильтры */}
      <div className="flex shrink-0 flex-wrap gap-2">
        {TABS.map(({ label, key }) => (
          <TabButton
            isActive={activeTab === key}
            text={label}
            onClick={() => setActiveTab(key)}
            key={key}
          />
        ))}
      </div>

      {/* Список */}
      <div className="flex flex-1 flex-col gap-1 overflow-y-auto pr-1 scrollbar-thin [scrollbar-color:rgba(255,255,255,0.2)_transparent] overscroll-contain">
        {activeTab === 'all' && (
          <div className="flex flex-col gap-1">
            {/* Любимые треки — всегда первыми */}
            {likedPlaylist && (
              <PlaylistCard playlist={likedPlaylist} key="liked" />
            )}
            {allItems.map((item) =>
              item.type === 'album' ? (
                <AlbumCard album={item.data} key={`album-${item.data.id}`} />
              ) : item.type === 'artist' ? (
                <ArtistCard artist={item.data} variant="row" key={`artist-${item.data.id}`} />
              ) : (
                <PlaylistCard playlist={item.data} key={`playlist-${item.data.id}`} />
              )
            )}
          </div>
        )}

        {activeTab === 'albums' && albums.map((album) => (
          <AlbumCard album={album} key={album.id} />
        ))}

        {activeTab === 'playlists' && (
          <>
            {likedPlaylist && (
              <PlaylistCard playlist={likedPlaylist} key="liked" />
            )}
            {otherPlaylists.map((playlist) => (
              <PlaylistCard playlist={playlist} key={playlist.id} />
            ))}
          </>
        )}

        {activeTab === 'artists' && artists.map((artist) => (
          <ArtistCard artist={artist} variant="row" key={artist.id} />
        ))}
      </div>
    </div>
  )
}