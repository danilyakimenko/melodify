import Image from 'next/image'
import Link from 'next/link'
import { MoreHorizontal, Share2, Plus, Disc3, Mic2 } from 'lucide-react'
import { getTrackById } from '@/src/services/tracks/getTrackById'
import { LikeButton } from '@/src/features/LikeButton'
import { notFound } from 'next/navigation'
import { TrackPagePlayButton } from '@/src/features/TrackPagePlayButton'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'
import { isTrackLiked } from '@/src/services/liked/isTrackLiked'

export default async function TrackPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const track = await getTrackById(id)

  if (!track) return notFound()

  const session = await getServerSession(authOptions)

  if (!session) throw new Error('Пользователь не авторизован')

  const isLiked = await isTrackLiked(session.user.id, track.id)

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] text-white">

      {/* 1. Динамический фон от обложки (более насыщенный для одного трека) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-50 blur-[120px] transition-all duration-1000 ease-in-out scale-110 bg-center bg-cover"
          style={{ backgroundImage: `url(${track.image})` }}
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[60px]" />
      </div>

      {/* 2. Основной контент */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-12 md:px-8">

        {/* Контейнер для карточки трека */}
        <div className="flex w-full max-w-4xl flex-col items-center gap-10 rounded-3xl border border-white/10 bg-black/40 p-8 shadow-2xl backdrop-blur-2xl md:flex-row md:items-stretch md:gap-12 md:p-12">

          {/* Обложка */}
          <div className="relative aspect-square w-full max-w-[320px] shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-2xl md:w-1/2">
            <Image
              src={track.image ?? '/images/Default_Track.jpg'}
              alt={track.title}
              fill
              className="object-cover"
              priority
            />
            {/* Иконка "винила" или легкий блик поверх обложки */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent opacity-0 transition-opacity hover:opacity-100" />
          </div>

          {/* Информация о треке */}
          <div className="flex flex-1 flex-col justify-center text-center md:text-left">

            {/* Тег */}
            <div className="mb-4 flex justify-center md:justify-start">
              <div className="flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-fuchsia-400">
                <Disc3 size={14} />
                <span>Сингл</span>
              </div>
            </div>

            {/* Название */}
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              {track.title}
            </h1>

            {/* Исполнитель и инфа */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-white/70 md:justify-start">
              <Link href={`/artist/${track.artistId}`} className="flex items-center gap-1 font-semibold text-white hover:underline">
                <Mic2 size={16} />
                {track.artist.name}
              </Link>
              <span>•</span>
              <span>2024</span>
              <span>•</span>
              <span>3:42</span>
            </div>

            {/* Кнопки действий */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <TrackPagePlayButton track={track} />


              <div className="flex items-center gap-3">
                <LikeButton track={track} isLiked={isLiked} />
                <button className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white" title="Добавить в плейлист">
                  <Plus size={20} />
                </button>
                <button className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white" title="Поделиться">
                  <Share2 size={20} />
                </button>
                <button className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white" title="Ещё">
                  <MoreHorizontal size={20} />
                </button>
              </div>
            </div>

            {/* Мини-статистика */}
            <div className="mt-10 flex items-center justify-center gap-6 border-t border-white/10 pt-6 md:justify-start">
              <div className="flex flex-col items-center md:items-start">
                <span className="text-lg font-bold text-white">1.2M</span>
                <span className="text-xs text-white/50">Прослушиваний</span>
              </div>
              <div className="flex flex-col items-center md:items-start">
                <span className="text-lg font-bold text-white">45K</span>
                <span className="text-xs text-white/50">Лайков</span>
              </div>
            </div>

          </div>
        </div>

        {/* Нижняя часть: Текст песни (Вместо списка альбома) */}
        <div className="mt-12 w-full max-w-4xl">
          <div className="flex items-center gap-2 mb-6">
            <h2 className="text-2xl font-bold">Текст песни</h2>
            <span className="rounded bg-white/10 px-2 py-0.5 text-xs text-white/50">В разработке</span>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
            {/* Градиентная маска снизу (чтобы показать, что текст обрезан) */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0a0a0a] to-transparent" />

            <p className="whitespace-pre-line text-lg leading-loose text-white/80">
              Здесь скоро появится текст этой песни. <br/>
              Пока что вы можете наслаждаться прослушиванием и визуализацией.
              <br/><br/>
              Neon lights are fading, in the city of dreams...
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}