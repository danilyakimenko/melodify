'use client'

import { useEffect, useRef, useState } from 'react'
import { Plus, Search, Library, ChevronRight, X } from 'lucide-react'
import { LibraryTabs } from '@/src/features/LibrarySidebar/ui/LibraryList'
import { searchLibrary, LibrarySearchResult } from '@/src/services/search/searchLibrary'
import { AlbumTabItem, ArtistTabItem, PlaylistTabItem } from '@/src/features/LibrarySidebar/ui/LibraryList/LibraryTabs'
import { CreatePlaylistModal } from '@/src/features/CreatePlaylistModal'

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

  return (
    <aside className="fixed left-0 top-14 bottom-0 z-40 hidden w-100 flex-col gap-4 overflow-hidden bg-black/40 p-6 backdrop-blur-xl lg:flex">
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
            aria-label="Развернуть"
            title="Развернуть"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Поиск */}
      <div className="flex text-white/40">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center justify-between gap-2">
            <Search size={20} />
            <input
              ref={inputRef}
              placeholder="Поиск..."
              className="bg-transparent outline-none text-white placeholder:text-white/40 "
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
            />
          </div>
          {inputValue.length > 0 && (
            <button onClick={() => setInputValue('')}>
              <X size={20}/>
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
      {/*Модальное окно создания плейлиста*/}
      <CreatePlaylistModal open={isCreateOpen} onOpenChange={setIsCreateOpen} />
    </aside>
  )
}