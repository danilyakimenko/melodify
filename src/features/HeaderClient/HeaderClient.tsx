'use client'

import { useEffect, useRef, useState } from 'react'
import { Session } from 'next-auth'
import { Button, buttonVariants } from '@/src/shared/ui/kit/Button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/src/shared/ui/kit/InputGroup'
import { SearchIcon } from 'lucide-react'
import Link from 'next/link'
import { signOut } from 'next-auth/react'
import Image from 'next/image'
import { useLikedStore } from '@/src/services/liked/useLikedStore'
import { searchAll, SearchResult } from '@/src/services/search/searchAll'

interface Props {
  session: Session | null
  profileId?: string
}

export const HeaderClient = ({ session, profileId }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [results, setResults] = useState<SearchResult>({ tracks: [], albums: [], artists: [] })
  const [isLoading, setIsLoading] = useState(false)

  // Серверный поиск с debounce
  useEffect(() => {
    const q = inputValue.trim()
    if (!q) {
      setResults({ tracks: [], albums: [], artists: [] })
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    const timer = setTimeout(async () => {
      try {
        const data = await searchAll(q)
        setResults(data)
      } catch (error) {
        console.error('Search failed:', error)
        setResults({ tracks: [], albums: [], artists: [] })
      } finally {
        setIsLoading(false)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [inputValue])

  const hasResults =
    results.tracks.length > 0 || results.albums.length > 0 || results.artists.length > 0

  const handleResultClick = () => {
    setIsSearchOpen(false)
    setInputValue('')
    const input = inputRef.current
    if (!input) return
    input.blur()
  }

  const fetchLikedTracks = useLikedStore(state => state.fetchLikedTracks)

  useEffect(() => {
    fetchLikedTracks()
  }, [fetchLikedTracks])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between gap-5 px-4 py-3 md:px-8">

        {/* Логотип */}
        <Link
          href="/"
          className={buttonVariants({
            variant: 'ghost',
            className: "text-xl font-black tracking-tighter bg-gradient-to-r from-fuchsia-400 to-violet-500 bg-clip-text text-transparent hover:bg-white/10 transition-colors"
          })}
        >
          Melodify
        </Link>

        {/* Поиск */}
        <div className="relative w-full max-w-[500px]">
          <InputGroup className="w-full border border-white/10 bg-white/5 focus-within:border-fuchsia-500/50 focus-within:bg-white/10 transition-all">
            <InputGroupInput
              placeholder="Поиск..."
              className="bg-transparent text-sm text-white placeholder:text-white/40 focus-visible:ring-0"
              onFocus={() => setIsSearchOpen(true)}
              onBlur={() => setIsSearchOpen(false)}
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              ref={inputRef}
            />
            <InputGroupAddon className="text-white/40">
              <SearchIcon size={18} />
            </InputGroupAddon>
          </InputGroup>

          {isSearchOpen && session && inputValue.length > 0 && (
            <div
              className="absolute max-h-115 top-full overflow-y-auto left-0 right-0 z-50 mt-2 overflow-hidden
               rounded-xl border border-white/10 bg-[#181818]/95 shadow-2xl backdrop-blur-xl
                [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.25)_transparent]
                 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full
                  [&::-webkit-scrollbar-thumb]:bg-white/20[&::-webkit-scrollbar-thumb:hover]:bg-fuchsia-400/50
               "
              onMouseDown={(e) => e.preventDefault()}
            >
              <div className="p-3">
                {isLoading ? (
                  <div className="flex items-center justify-center py-10 text-center">
                    <SearchIcon size={32} className="mb-3 animate-pulse text-white/20" />
                    <p className="text-sm font-medium text-white/60">Поиск...</p>
                  </div>
                ) : hasResults ? (
                  <div className="flex flex-col gap-2">

                    {/* ТРЕКИ */}
                    {results.tracks.length > 0 && (
                      <div>
                        <div className="px-3 py-2 text-sm font-semibold uppercase tracking-wider text-white/40">
                          Треки
                        </div>
                        {results.tracks.map((track) => (
                          <Link
                            className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left transition-colors hover:bg-white/10"
                            href={`/track/${track.id}`}
                            key={`track-${track.id}`}
                            onClick={handleResultClick}
                          >
                            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                              <Image
                                src={track.image ?? '/images/Default_Track.jpg'}
                                alt={track.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex flex-col overflow-hidden">
                              <span className="truncate text-base font-semibold text-white">{track.title}</span>
                              <span className="truncate text-sm text-white/50">{track.artist.name}</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}

                    {/* АЛЬБОМЫ */}
                    {results.albums.length > 0 && (
                      <div>
                        <div className="px-3 py-2 text-sm font-semibold uppercase tracking-wider text-white/40">
                          Альбомы
                        </div>
                        {results.albums.map((album) => (
                          <Link
                            className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left transition-colors hover:bg-white/10"
                            href={`/album/${album.id}`}
                            key={`album-${album.id}`}
                            onClick={handleResultClick}
                          >
                            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                              <Image
                                src={album.image ?? '/images/Default_Track.jpg'}
                                alt={album.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex flex-col overflow-hidden">
                              <span className="truncate text-base font-semibold text-white">{album.title}</span>
                              <span className="truncate text-sm text-white/50">{album.artist.name}</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}

                    {/* АРТИСТЫ */}
                    {results.artists.length > 0 && (
                      <div>
                        <div className="px-3 py-2 text-sm font-semibold uppercase tracking-wider text-white/40">
                          Артисты
                        </div>
                        {results.artists.map((artist) => (
                          <Link
                            className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left transition-colors hover:bg-white/10"
                            href={`/artist/${artist.id}`}
                            key={`artist-${artist.id}`}
                            onClick={handleResultClick}
                          >
                            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
                              <Image
                                src={artist.image ?? '/images/Default_Track.jpg'}
                                alt={artist.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex flex-col overflow-hidden">
                              <span className="truncate text-base font-semibold text-white">{artist.name}</span>
                              <span className="truncate text-sm text-white/50">Исполнитель</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}

                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <SearchIcon size={32} className="mb-3 text-white/20" />
                    <p className="text-sm font-medium text-white/80">Ничего не найдено</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {isSearchOpen && !session && (
            <div
              className="absolute top-full left-0 right-0 z-50 mt-2 overflow-hidden rounded-xl border border-white/10 bg-[#181818]/95 p-6 text-center shadow-2xl backdrop-blur-xl"
              onMouseDown={(e) => e.preventDefault()}
            >
              <p className="text-sm text-white/60">
                Чтобы воспользоваться поиском,{' '}
                <a href="/auth/login" className="font-medium text-fuchsia-400 hover:text-fuchsia-300 hover:underline">
                  войдите в аккаунт
                </a>
                .
              </p>
            </div>
          )}
        </div>

        {/* Кнопки авторизации */}
        <div className="flex items-center gap-3">
          {session ? (
            <>
              <Button
                className="text-sm font-medium text-white/70 hover:text-white hover:bg-white/30 transition-colors"
                variant="ghost"
                nativeButton={false}
                render={<Link href={`/profile/${profileId}`}></Link>}
              >
                Профиль
              </Button>
              <Button
                className="rounded-full bg-white text-sm font-semibold text-black shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all  hover:bg-fuchsia-400 hover:shadow-[0_0_20px_rgba(232,121,249,0.4)] hover:text-white"
                onClick={() => signOut()}
              >
                Выйти
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                nativeButton={false}
                render={<Link href="/auth/login"></Link>}
                className="text-sm font-medium text-white/70 hover:text-white hover:bg-white/30 transition-colors"
              >
                Войти
              </Button>
              <Button
                className="rounded-full bg-white text-sm font-semibold text-black shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all  hover:bg-fuchsia-400 hover:shadow-[0_0_20px_rgba(232,121,249,0.4)] hover:text-white"
                nativeButton={false}
                render={<Link href="/auth/register"></Link>}
              >
                Зарегистрироваться
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}