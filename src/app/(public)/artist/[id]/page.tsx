import Image from 'next/image'
import Link from 'next/link'
import {
  Play,
  MoreHorizontal,
  Share2,
  UserPlus,
  TrendingUp,
  Users,
  Globe,
} from 'lucide-react'
import { FaTwitter, FaInstagram, FaYoutube, FaSoundcloud } from 'react-icons/fa'
import { notFound } from 'next/navigation'
import { getArtistById } from '@/src/services/artists/getArtistById'
import { getTracksByArtistId } from '@/src/services/tracks/getTracksByArtistId'

export default async function ArtistPage({ params }: { params: Promise<{ id: string}>}) {
  const { id } = await params
  const artist = await getArtistById(id)
  if (!artist) notFound()
  const tracks = await getTracksByArtistId(id)

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] text-white">

      {/* 1. Динамический фон от аватара артиста */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-50 blur-[100px] scale-110 bg-center bg-cover"
          style={{
            backgroundImage: `url(${artist.image})`,
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* 2. Основной контент */}
      <div className="relative z-10 container mx-auto max-w-6xl px-4 py-12 md:px-8">

        {/* Шапка артиста */}
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-end">

          {/* Аватар */}
          <div className="relative h-56 w-56 shrink-0 overflow-hidden rounded-full border-4 border-white/10 shadow-2xl md:h-64 md:w-64">
            <Image
              src={artist.image}
              alt={artist.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Инфо */}
          <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">

            {/* Жанры */}
            <div className="mb-3 flex flex-wrap items-center justify-center gap-2 md:justify-start">
              {artist.genres.map((genre, index) => (
                <span
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70"
                  key={index}
                >
                  {genre}
              </span>
              ))}
            </div>

            <h1 className="text-4xl font-black tracking-tight sm:text-6xl md:text-7xl">
              {artist.name}
            </h1>

            {/* Статистика */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-white/70 md:justify-start">
              <span className="flex items-center gap-1.5">
                <Globe size={16} className="text-fuchsia-400" />
                {artist.country}
              </span>
              <span className="flex items-center gap-1.5">
                <TrendingUp size={16} className="text-fuchsia-400" />
                {artist.monthlyListeners} слушателей в месяц
              </span>
              <span className="flex items-center gap-1.5">
                <Users size={16} className="text-violet-400" />
                {artist.followers} подписчиков
              </span>
            </div>

            {/* Кнопки действий */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <button className="flex h-14 w-14 items-center justify-center rounded-full bg-fuchsia-500 text-white shadow-[0_0_30px_rgba(217,70,239,0.4)] transition-transform hover:scale-105 hover:bg-fuchsia-400">
                <Play size={28} fill="currentColor" className="ml-1" />
              </button>

              <button className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/10">
                <UserPlus size={18} />
                Подписаться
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

        {/* Информация об артисте */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">

          {/* Биография + страна */}
          <div className="col-span-1 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md md:col-span-2">
            <h2 className="mb-4 text-xl font-bold text-white">О исполнителе</h2>
            <p className="text-sm leading-relaxed text-white/70">{artist.bio}</p>
          </div>

          {/* Детали */}
          <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/40">
              Детали
            </h3>

            <a
              href={artist.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-fuchsia-400"
            >
              <Globe size={16} />
              {artist.website.slice(8, -1)}
            </a>

            {/* Соцсети — иконки-ссылки */}
            <div className="mt-2 flex flex-wrap gap-3">
              {artist.socials.map((social) => {
                const icon = (() => {
                  switch (social.name.toLowerCase()) {
                    case 'x':
                    case 'twitter':
                      return <FaTwitter size={18} />
                    case 'instagram':
                      return <FaInstagram size={18} />
                    case 'youtube':
                      return <FaYoutube size={18} />
                    case 'soundcloud':
                      return <FaSoundcloud size={18} />
                    default:
                      return <Globe size={18} />
                  }
                })()

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {icon}
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Популярные треки */}
        <div className="mt-16">
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight">Популярные треки</h2>
          </div>

          <div className="flex flex-col gap-2">
            {/* Заголовок таблицы */}
            <div className="grid grid-cols-[auto_1fr_1fr_auto_auto] gap-6 border-b border-white/10 px-4 pb-2 text-xs font-medium uppercase tracking-wider text-white/40">
              <span className="w-8 text-center">#</span>
              <span>Название</span>
              <span>Альбом</span>
              <span className="w-24 text-right">Прослушивания</span>
              <span className="w-16 text-right">Время</span>
            </div>

            {/* Строки */}
            {tracks.map((track, index) => (
              <div
                key={track.id}
                className="group grid grid-cols-[auto_1fr_1fr_auto_auto] items-center gap-6 rounded-xl px-4 py-3 transition-colors hover:bg-white/5"
              >
                <div className="flex w-8 items-center justify-center">
                  <span className="text-sm text-white/40 group-hover:hidden">{index + 1}</span>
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
                    <span className="truncate text-xs text-white/50">{track.artist}</span>
                  </div>
                </div>

                <div className="truncate text-sm text-white/50">
                  {track.album}
                </div>

                <div className="w-24 text-right text-sm tabular-nums text-white/40">
                  {track.listeners}
                </div>

                <div className="w-16 text-right text-sm tabular-nums text-white/40">
                  {track.duration}
                </div>
              </div>
            ))}
          </div>

          {/* Кнопка "Показать все" внизу */}
          {tracks.length > 6 && (
            <div className="mt-8 flex justify-center">
              <Link
                href="#"
                className="rounded-full border border-white/10 bg-white/5 px-6 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                Показать все
              </Link>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}