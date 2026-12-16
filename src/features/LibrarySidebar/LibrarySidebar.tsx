import Image from 'next/image'
import Link from 'next/link'
import { Plus, Search, Library, ChevronRight, ListMusic } from 'lucide-react'
import { getAlbums } from '@/src/services/albums/getAlbums'
import { getArtists } from '@/src/services/artists/getArtists'

export const LibrarySidebar = async () => {
  const albums = await getAlbums()
  const artists = await getArtists()

  return (
    <aside
      className="fixed left-0 top-14 bottom-0 z-40 hidden w-100 flex-col gap-4 overflow-hidden rounded-md  bg-black/40 p-4 backdrop-blur-xl lg:flex"
    >
      {/* Заголовок библиотеки */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-white/80">
          <Library size={20} />
          <span className="text-sm font-semibold">Библиотека</span>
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

      {/* Фильтры */}
      <div className="flex flex-wrap gap-2">
        <button className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20">
          Альбомы
        </button>
        <button className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/60 transition-colors hover:bg-white/10 hover:text-white">
          Плейлисты
        </button>
        <button className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/60 transition-colors hover:bg-white/10 hover:text-white">
          Артисты
        </button>
      </div>

      {/* Поиск / сортировка */}
      <div className="flex items-center justify-between text-xs text-white/40">
        <div className="flex items-center gap-1.5">
          <Search size={14} />
          <input placeholder="Поиск..."/>
        </div>
        <span>Недавние</span>
      </div>

      {/* Список (скроллится только внутри сайдбара) */}
      <div className="flex flex-1 flex-col gap-1 overflow-y-auto pr-1 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.2)_transparent]">
        {albums.map((album) => (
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
        ))}
      </div>
    </aside>
  )
}