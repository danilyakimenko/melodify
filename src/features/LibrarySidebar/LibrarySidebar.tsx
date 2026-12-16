'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Plus, Search, Library, ChevronRight, ListMusic } from 'lucide-react'

// Моковые данные (потом замените на реальные альбомы/плейлисты)
const MOCK_ALBUMS = [
  {
    id: '1',
    title: 'Chainsaw man Original Soundtrack',
    artist: 'Kensuke Ushio',
    image: '/images/Sweet_Dreams.jpg',
    type: 'Album',
  },
  {
    id: '2',
    title: 'Yofukashi No Uta - Single',
    artist: 'Creepy Nuts',
    image: '/images/Yofukashi_No_Uta.jpg',
    type: 'Single',
  },
  {
    id: '3',
    title: 'Dorohedoro Original Soundtrack',
    artist: '(K)NoW_NAME',
    image: '/images/Welcome_To_Chaos.jpg',
    type: 'Album',
  },
  {
    id: '4',
    title: 'Higurashi no Naku Koro ni - Single',
    artist: 'Eiko Shimamiya',
    image: '/images/Higurashi_When_They_Cry.jpg',
    type: 'Single',
  },
  {
    id: '5',
    title: 'The Future Diary Original Soundtrack',
    artist: 'Yōsei Teikoku',
    image: '/images/Filament.jpg',
    type: 'Album',
  },
]

export const LibrarySidebar = () => {
  return (
    <aside className="sticky top-0 hidden h-[calc(100vh-6rem)] w-72 shrink-0 flex-col gap-4 overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-xl lg:flex">

      {/* Заголовок библиотеки */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-white/80">
          <Library size={20} />
          <span className="text-sm font-semibold">Your Library</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Создать плейлист"
            title="Создать"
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

      {/* Фильтры (как в Spotify: Playlists / Albums / Artists) */}
      <div className="flex flex-wrap gap-2">
        <button className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20">
          Playlists
        </button>
        <button className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/60 transition-colors hover:bg-white/10 hover:text-white">
          Albums
        </button>
        <button className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/60 transition-colors hover:bg-white/10 hover:text-white">
          Artists
        </button>
      </div>

      {/* Поиск / сортировка (визуально) */}
      <div className="flex items-center justify-between text-xs text-white/40">
        <div className="flex items-center gap-1.5">
          <Search size={14} />
          <span>Поиск в библиотеке</span>
        </div>
        <span>Недавние</span>
      </div>

      {/* Список */}
      <div className="flex flex-1 flex-col gap-1 overflow-y-auto pr-1 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.2)_transparent]">
        {MOCK_ALBUMS.map((album) => (
          <Link
            key={album.id}
            href={`/album/${album.id}`}
            className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white/10"
          >
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
              <Image
                src={album.image}
                alt={album.title}
                fill
                className="object-cover"
              />
              {/* Оверлей с иконкой Play при ховере */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <ListMusic size={18} className="text-white" />
              </div>
            </div>

            <div className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-semibold text-white">{album.title}</span>
              <span className="truncate text-xs text-white/50">{album.type} • {album.artist}</span>
            </div>
          </Link>
        ))}
      </div>
    </aside>
  )
}