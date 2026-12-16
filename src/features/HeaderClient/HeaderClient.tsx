'use client'

import { useEffect, useRef, useState } from 'react'
import { Session } from 'next-auth'
import { Track } from '@/src/shared/api/tracks'
import { Button, buttonVariants } from '@/src/shared/ui/kit/Button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/src/shared/ui/kit/InputGroup'
import { SearchIcon } from 'lucide-react'
import Link from 'next/link'
import { signOut } from 'next-auth/react'
import Image from 'next/image'
import { useLikedStore } from '@/src/shared/model/useLikedStore'

interface Props {
  session: Session | null
  profileId?: string
  tracks: Track[]
}

export const HeaderClient = ({ session, profileId, tracks }:Props) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false)
  const [inputValue, setInputValue] = useState<string>('')

  const filteredTracks = inputValue.trim().length === 0 ? [] : tracks.filter(track =>
    track.title.toLowerCase().includes(inputValue.toLowerCase()) ||
    track.artist.toLowerCase().includes(inputValue.toLowerCase()))

  const handleTrackClick = () => {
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

        {/* Логотип с градиентом */}
        <Link
          href="/"
          className={buttonVariants({
            variant: 'ghost',
            className: "text-xl font-black tracking-tighter bg-gradient-to-r from-fuchsia-400 to-violet-500 bg-clip-text text-transparent hover:bg-white/10 transition-colors"
          })}
        >
          Melodify
        </Link>

        {/* Поиск с выпадающим меню */}
        <div className="relative w-full max-w-[500px]">
          <InputGroup
            className="w-full border border-white/10 bg-white/5 focus-within:border-fuchsia-500/50 focus-within:bg-white/10 transition-all"
          >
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
                  <div className="px-3 py-2 text-sm font-semibold uppercase tracking-wider text-white/40">
                    Результаты поиска
                  </div>


                {filteredTracks.length > 0 ? filteredTracks.map(({ id, image, title, artist }) => (
                  <Link
                    className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left transition-colors hover:bg-white/10"
                    href={`/track/${id}`}
                    key={id}
                    onClick={handleTrackClick}
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                      <Image src={image} alt={title} fill className="object-cover" />
                    </div>
                    <div className="flex flex-col overflow-hidden">
                      <span className="truncate text-base font-semibold text-white">{title}</span>
                      <span className="truncate text-sm text-white/50">{artist}</span>
                    </div>
                  </Link>


                )) : (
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
          {session ? (<>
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
              </Button></>)
            : (<>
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
              </Button></>)}
        </div>
      </div>
    </header>
  )
}