'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Plus, Search, Library, ChevronRight, ChevronLeft, X, Heart } from 'lucide-react'
import { LibraryTabs } from '@/src/features/LibrarySidebar/ui/LibraryList'
import { searchLibrary, LibrarySearchResult } from '@/src/services/search/searchLibrary'
import {
  AlbumTabItem,
  ArtistTabItem,
  PlaylistTabItem,
} from '@/src/features/LibrarySidebar/ui/LibraryList/LibraryTabs'
import { CreatePlaylistModal } from '@/src/features/CreatePlaylistModal'
import { buildAllItems } from '@/src/shared/lib/buildAllItems'
import { cn } from '@/src/shared/lib/utils'

interface Props {
  albums: AlbumTabItem[]
  artists: ArtistTabItem[]
  playlists: PlaylistTabItem[]
}

export const LibrarySidebar = ({ albums, artists, playlists }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const [inputValue, setInputValue] = useState('')
  const [results, setResults] = useState<LibrarySearchResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('library-sidebar-collapsed')
    if (saved === 'true') setIsCollapsed(true)
    setIsHydrated(true)
  }, [])

  useEffect(() => {
    if (!isHydrated) return
    localStorage.setItem('library-sidebar-collapsed', String(isCollapsed))
  }, [isCollapsed, isHydrated])

  useEffect(() => {
    const q = inputValue.trim()
    if (!q) {
      setResults(null)
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    const timer = setTimeout(async () => {
      try {
        const data = await searchLibrary(q)
        setResults(data)
      } catch (error) {
        console.error('Library search failed:', error)
        setResults(null)
      } finally {
        setIsLoading(false)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [inputValue])

  const displayedAlbums = results ? results.albums : albums
  const displayedArtists = results ? results.artists : artists
  const displayedPlaylists = results ? results.playlists : playlists

  const likedPlaylist = displayedPlaylists.find((p) => p.isLikedSongs)
  const otherPlaylists = displayedPlaylists.filter((p) => !p.isLikedSongs)

  // Тот же порядок, что во вкладке «Все» в LibraryTabs
  const allItems = buildAllItems(displayedAlbums, displayedArtists, otherPlaylists)

  return (
    <aside
      className={cn(
        'fixed left-0 top-14 bottom-0 z-40 hidden flex-col gap-4 overflow-hidden bg-black/40 backdrop-blur-xl transition-all duration-300 lg:flex',
        isCollapsed ? 'w-20 items-center px-3 py-4' : 'w-100 p-6',
        !isHydrated && 'invisible'
      )}
    >
      {isCollapsed ? (
        <>
          {/* Свернутый вид: кнопки сверху */}
          <div className="flex flex-col items-center gap-3">
            <button
              onClick={() => setIsCollapsed(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Развернуть"
              title="Развернуть"
            >
              <ChevronRight size={18} />
            </button>
            <button
              onClick={() => setIsCreateOpen(true)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Создать плейлист"
              title="Создать"
            >
              <Plus size={18} />
            </button>
          </div>

          {/* Вертикальный список обложек */}
          <div className="flex flex-1 flex-col items-center gap-3 overflow-y-auto scrollbar-none">
            {/* Любимые треки — первыми */}
            {likedPlaylist && (
              <Link
                href="/liked"
                className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl transition-transform hover:scale-105"
                title={likedPlaylist.title}
              >
                {likedPlaylist.image ? (
                  <Image
                    src={likedPlaylist.image}
                    alt={likedPlaylist.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-fuchsia-600 to-violet-700">
                    <Heart fill="currentColor" className="text-white/90" size={20} />
                  </div>
                )}
              </Link>
            )}

            {/* Остальное в том же порядке, что во вкладке «Все» */}
            {allItems.map((item) => {
              if (item.type === 'album') {
                return (
                  <Link
                    key={`album-${item.data.id}`}
                    href={`/album/${item.data.id}`}
                    className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl transition-transform hover:scale-105"
                    title={item.data.title}
                  >
                    <Image
                      src={item.data.image ?? '/images/Default_Track.jpg'}
                      alt={item.data.title}
                      fill
                      className="object-cover"
                    />
                  </Link>
                )
              }

              if (item.type === 'artist') {
                return (
                  <Link
                    key={`artist-${item.data.id}`}
                    href={`/artist/${item.data.id}`}
                    className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full transition-transform hover:scale-105"
                    title={item.data.name}
                  >
                    <Image
                      src={item.data.image ?? '/images/Default_Avatar.png'}
                      alt={item.data.name}
                      fill
                      className="object-cover"
                    />
                  </Link>
                )
              }

              return (
                <Link
                  key={`playlist-${item.data.id}`}
                  href={`/playlist/${item.data.id}`}
                  className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl transition-transform hover:scale-105"
                  title={item.data.title}
                >
                  <Image
                    src={item.data.image ?? '/images/Default_Track.jpg'}
                    alt={item.data.title}
                    fill
                    className="object-cover"
                  />
                </Link>
              )
            })}
          </div>
        </>
      ) : (
        <>
          {/* Заголовок библиотеки */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-white/80">
              <Library size={20} />
              <span className="font-semibold">Библиотека</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                aria-label="Создать плейлист"
                title="Создать"
                onClick={() => setIsCreateOpen(true)}
              >
                <Plus size={18} />
              </button>
              <button
                className="hidden h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:flex"
                aria-label="Свернуть"
                title="Свернуть"
                onClick={() => setIsCollapsed(true)}
              >
                <ChevronLeft size={18} />
              </button>
            </div>
          </div>

          {/* Поиск */}
          <div className="flex text-white/40">
            <div className="flex w-full items-center justify-between">
              <div className="flex items-center justify-between gap-2">
                <Search size={20} />
                <input
                  ref={inputRef}
                  placeholder="Поиск..."
                  className="bg-transparent text-white outline-none placeholder:text-white/40"
                  value={inputValue}
                  onChange={(event) => setInputValue(event.target.value)}
                />
              </div>
              {inputValue.length > 0 && (
                <button onClick={() => setInputValue('')}>
                  <X size={20} />
                </button>
              )}
            </div>
          </div>

          {/* Фильтры + список */}
          <LibraryTabs
            albums={displayedAlbums}
            artists={displayedArtists}
            playlists={displayedPlaylists}
          />
        </>
      )}

      {/* Модальное окно создания плейлиста */}
      <CreatePlaylistModal open={isCreateOpen} onOpenChange={setIsCreateOpen} />
    </aside>
  )
}