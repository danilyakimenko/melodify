'use client'

import { Button, buttonVariants } from '@/src/shared/ui/kit/Button'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/src/shared/ui/kit/InputGroup"
import { SearchIcon } from 'lucide-react'
import { signOut, useSession } from 'next-auth/react'
import Link from 'next/link'
import { useState } from 'react'
import Image from 'next/image' // Для обложек в результатах поиска

export const Header = () => {
  const { data: session } = useSession()
  const profileId = session?.user?.id
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  // Моковые данные для поиска (в реальности будут приходить из БД)
  const MOCK_TRACKS = [
    { id: 1, title: 'Neon Skyline', author: 'Aurora Waves', img: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=64&h=64&fit=crop' },
    { id: 2, title: 'Midnight Drive', author: 'Lunar Echo', img: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=64&h=64&fit=crop' },
    { id: 3, title: 'Golden Hour', author: 'Solar Bloom', img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=64&h=64&fit=crop' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between gap-5 px-4 py-3 md:px-8">

        {/* Логотип с градиентом */}
        <a
          href="/"
          className={buttonVariants({
            variant: 'ghost',
            className: "text-xl font-black tracking-tighter bg-gradient-to-r from-fuchsia-400 to-violet-500 bg-clip-text text-transparent hover:bg-white/10 transition-colors"
          })}
        >
          Melodify
        </a>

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
            />
            <InputGroupAddon className="text-white/40">
              <SearchIcon size={18} />
            </InputGroupAddon>
          </InputGroup>

          {/* ВЫПАДАЮЩИЙ СПИСОК */}
          {isSearchOpen && (
            // onMouseDown нужен, чтобы список не закрывался, пока мы кликаем по нему (до срабатывания onBlur)
            <div
              className="absolute top-full left-0 right-0 z-50 mt-2 overflow-hidden rounded-xl border border-white/10 bg-[#181818]/95 shadow-2xl backdrop-blur-xl"
              onMouseDown={(e) => e.preventDefault()}
            >
              <div className="p-2">
                <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white/40">
                  Результаты поиска
                </div>

                {/* Примеры элементов списка */}
                {MOCK_TRACKS.map((track) => (
                  <button
                    key={track.id}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-white/10"
                  >
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md">
                      <Image src={track.img} alt={track.title} fill className="object-cover" />
                    </div>
                    <div className="flex flex-col overflow-hidden">
                      <span className="truncate text-sm font-medium text-white">{track.title}</span>
                      <span className="truncate text-xs text-white/50">{track.author}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="border-t border-white/5 bg-white/5 px-4 py-2 text-center text-xs text-white/40">
                Нажмите Enter, чтобы увидеть все результаты
              </div>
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