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
import { getArtistById } from '@/src/shared/api/getArtistById'

export default async function ArtistPage({ params}: { params: Promise<{ id: string}>}) {
  const { id } = await params
  const artist = await getArtistById(id)
  if (!artist) notFound()

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] text-white">

      {/* 1. Динамический фон */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-40 blur-[120px] transition-all duration-1000 ease-in-out scale-110 bg-center bg-cover"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1493225457124-a1a2a5f5cb27?w=1000&h=1000&fit=crop)`,
          }}
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[50px]" />
      </div>

      {/* 2. Основной контент */}
      <div className="relative z-10 container mx-auto max-w-6xl px-4 py-12 md:px-8">

        {/* Шапка артиста */}
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-end">

          {/* Аватар */}
          <div className="relative h-56 w-56 shrink-0 overflow-hidden rounded-full border-4 border-white/10 shadow-2xl md:h-64 md:w-64">
            <Image
              src="https://images.unsplash.com/photo-1493225457124-a1a2a5f5cb27?w=800&h=800&fit=crop"
              alt="Аватар артиста"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Инфо */}
          <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">

            {/* Жанры */}
            <div className="mb-3 flex flex-wrap items-center justify-center gap-2 md:justify-start">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70">
                Electronic
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70">
                Ambient
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70">
                Soundtrack
              </span>
            </div>

            <h1 className="text-4xl font-black tracking-tight sm:text-6xl md:text-7xl">
              Kensuke Ushio
            </h1>

            {/* Статистика */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-white/70 md:justify-start">
              <span className="flex items-center gap-1.5">
                <Globe size={16} className="text-fuchsia-400" />
                Japan
              </span>
              <span className="flex items-center gap-1.5">
                <TrendingUp size={16} className="text-fuchsia-400" />
                1.8M слушателей в месяц
              </span>
              <span className="flex items-center gap-1.5">
                <Users size={16} className="text-violet-400" />
                150K подписчиков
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
            <p className="text-sm leading-relaxed text-white/70">
              Японский композитор и музыкант, известный своими работами для аниме, включая «Форму голоса», «Человек-бензопила» и «Звук! Эуфониум». Также выступает под псевдонимом Agraph.
            </p>
          </div>

          {/* Детали */}
          <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/40">
              Детали
            </h3>

            {/* Сайт — текстовая ссылка */}
            <a
              href="https://agraph.jp/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-fuchsia-400"
            >
              <Globe size={16} />
              agraph.jp
            </a>

            {/* Соцсети — иконки-ссылки */}
            <div className="mt-2 flex flex-wrap gap-3">
              <a
                href="https://x.com/agraph"
                target="_blank"
                rel="noopener noreferrer"
                title="X / Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <FaTwitter size={18} />
              </a>
              <a
                href="https://instagram.com/agraph"
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="https://youtube.com/@agraph"
                target="_blank"
                rel="noopener noreferrer"
                title="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <FaYoutube size={18} />
              </a>
              <a
                href="https://soundcloud.com/agraph"
                target="_blank"
                rel="noopener noreferrer"
                title="SoundCloud"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <FaSoundcloud size={18} />
              </a>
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
            {[1, 2, 3, 4, 5].map((item, idx) => (
              <div
                key={item}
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
                      src={`https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=100&h=100&fit=crop&q=${idx + 1}`}
                      alt=""
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col truncate">
                    <span className="truncate text-sm font-semibold text-white">Neon Skyline {idx + 1}</span>
                    <span className="truncate text-xs text-white/50">Kensuke Ushio</span>
                  </div>
                </div>

                <div className="truncate text-sm text-white/50">
                  Synthwave Dreams
                </div>

                <div className="w-24 text-right text-sm tabular-nums text-white/40">
                  {['1.2M', '980K', '750K', '610K', '540K'][idx]}
                </div>

                <div className="w-16 text-right text-sm tabular-nums text-white/40">
                  3:42
                </div>
              </div>
            ))}
          </div>

          {/* Кнопка "Показать все" внизу */}
          <div className="mt-8 flex justify-center">
            <Link
              href="#"
              className="rounded-full border border-white/10 bg-white/5 px-6 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              Показать все
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}