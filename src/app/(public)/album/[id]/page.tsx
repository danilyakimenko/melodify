import Image from 'next/image'
import Link from 'next/link'
import {
  Play,
  MoreHorizontal,
  Share2,
  Disc3,
  Heart,
} from 'lucide-react'
import { getAlbumById } from '@/src/services/albums/getAlbumById'
import { notFound } from 'next/navigation'
import { getTracksFromAlbum } from '@/src/services/tracks/getTracksFromAlbum'

export default async function AlbumPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const album = await getAlbumById(id)

  if (!album) notFound()

  const tracksFromAlbum = await getTracksFromAlbum(album.id)

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] text-white">

      {/* 1. Динамический фон от обложки */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-60 blur-[60px] transition-all duration-1000 ease-in-out scale-110 bg-center bg-cover"
          style={{
            backgroundImage: `url(${album.image})`,
          }}
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[50px]" />
      </div>

      {/* 2. Основной контент */}
      <div className="relative z-10 container mx-auto max-w-6xl px-4 py-12 md:px-8">

        {/* Шапка альбома */}
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-end">

          {/* Обложка */}
          <div className="relative h-56 w-56 shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-2xl md:h-64 md:w-64">
            <Image
              src={album.image}
              alt={album.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Инфо */}
          <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">

            <div className="mb-3 flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-fuchsia-400">
              <Disc3 size={14} />
              <span>Альбом</span>
            </div>

            <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              {album.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-white/70 md:justify-start">
              <Link href={`/artist/${album.artistId}`} className="flex items-center gap-1 font-semibold text-white hover:underline">
                {album.artist}
              </Link>
              <span>•</span>
              <span>{album.year}</span>
              <span>•</span>
              <span>{tracksFromAlbum.length} трека, 18 мин</span>
            </div>

            {/* Кнопки действий */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <button className="flex h-14 w-14 items-center justify-center rounded-full bg-fuchsia-500 text-white shadow-[0_0_30px_rgba(217,70,239,0.4)] transition-transform hover:scale-105 hover:bg-fuchsia-400">
                <Play size={28} fill="currentColor" className="ml-1" />
              </button>

              <button className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/10">
                <Heart size={18} />
                В избранное
              </button>

              <button className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                <Share2 size={18} />
              </button>

              <button className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                <MoreHorizontal size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Описание альбома */}
        {album.description && (
          <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/40">
              Описание
            </h2>
            <p className="text-sm leading-relaxed text-white/70">
              {album.description}
            </p>
          </div>
        )}

        {/* Список треков альбома */}
        <div className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Треки</h2>
          </div>

          <div className="flex flex-col gap-2">
            {/* Заголовок таблицы */}
            <div className="grid grid-cols-[auto_1fr_1fr_auto_auto] gap-6 border-b border-white/10 px-4 pb-2 text-xs font-medium uppercase tracking-wider text-white/40">
              <span className="w-8 text-center">#</span>
              <span>Название</span>
              <span>Исполнитель</span>
              <span className="w-24 text-right">Прослушивания</span>
              <span className="w-16 text-right">Время</span>
            </div>

            {/* Строки */}
            {tracksFromAlbum.map((track, idx) => (
              <div
                key={track.id}
                className="group grid grid-cols-[auto_1fr_1fr_auto_auto] items-center gap-6 rounded-xl px-4 py-3 transition-colors hover:bg-white/5"
              >
                <div className="flex w-8 items-center justify-center">
                  <span className="text-sm text-white/40 group-hover:hidden">{idx + 1}</span>
                  <button className="hidden text-white group-hover:block">
                    <Play size={16} fill="currentColor" />
                  </button>
                </div>

                <div className="flex items-center gap-3 truncate">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md">
                    <Image
                      src={track.image}
                      alt={track.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col truncate">
                    <span className="truncate text-sm font-semibold text-white">{track.title}</span>
                  </div>
                </div>

                <div className="truncate text-sm text-white/50">{album.artist}</div>

                <div className="w-24 text-right text-sm tabular-nums text-white/40">
                  {track.listeners}
                </div>

                <div className="w-16 text-right text-sm tabular-nums text-white/40">
                  {track.duration}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}