import { Plus, Search, Library, ChevronRight } from 'lucide-react'
import { LibraryTabs } from '@/src/features/LibrarySidebar/ui/LibraryList'
import { Album } from '@/src/services/albums/album'
import { Artist } from '@/src/services/artists/artist'

interface Props {
  albums: Album[]
  artists: Artist[]
}

export const LibrarySidebar = ({ albums, artists }: Props) => {
  return (
    <aside className="fixed left-0 top-14 bottom-0 z-40 hidden w-100 flex-col gap-4 overflow-hidden bg-black/40 p-4 backdrop-blur-xl lg:flex">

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

      {/* Поиск / сортировка */}
      <div className="flex items-center justify-between text-xs text-white/40">
        <div className="flex items-center gap-2">
          <Search size={14} />
          <input
            placeholder="Поиск..."
            className="bg-transparent outline-none placeholder:text-white/40"
          />
        </div>
        <span>Недавние</span>
      </div>

      {/* Фильтры + список */}
      <LibraryTabs albums={albums} artists={artists} />
    </aside>
  )
}