'use client'

import Image from 'next/image'
import { Settings, LogOut, Play, MoreHorizontal, Clock, ListMusic, Star, Disc3, Hash } from 'lucide-react'
import { signOut, useSession } from 'next-auth/react'

export default function ProfilePage() {
  const { data: session } = useSession()
  console.log(session)

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] text-white">

      {/* 1. Динамический фон (Пятна) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] h-[50vh] w-[50vw] animate-pulse rounded-full bg-fuchsia-600/20 blur-[120px] mix-blend-screen" />
        <div className="absolute -bottom-[20%] -right-[10%] h-[50vh] w-[50vw] rounded-full bg-violet-600/20 blur-[120px] mix-blend-screen" />
      </div>

      {/* Затемняющий слой */}
      <div className="absolute inset-0 z-0 bg-black/40 backdrop-blur-[2px]" />

      {/* 2. Основной контент */}
      <div className="relative z-10 container mx-auto max-w-5xl px-4 py-12 md:px-8">

        {/* Шапка профиля */}
        <div className="flex flex-col items-center gap-8 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl md:flex-row md:items-end md:justify-between md:p-10">

          <div className="flex flex-col items-center gap-6 md:flex-row md:items-end">
            {/* Аватар */}
            <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-[#0a0a0a] shadow-2xl">
              <Image
                src={session?.user.image || '/images/Default_Avatar.png'}
                alt="Аватар пользователя"
                fill
                className="object-cover"
              />
            </div>

            {/* Инфо */}
            <div className="flex flex-col items-center md:items-start">
              <span className="text-xs font-medium uppercase tracking-wider text-fuchsia-400">Слушатель</span>
              <h1 className="mt-1 text-4xl font-black tracking-tight sm:text-5xl">{session?.user.name}</h1>

              {/* Строка с ID, ником и датой */}
              <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-sm text-white/50">
                <span className="flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-xs">
                  <Hash size={12} className="text-fuchsia-400" />
                  ID: {session?.user.id}
                </span>
                <span className="hidden sm:inline">•</span>
                <span>Присоединился в 2024</span>
              </div>
            </div>
          </div>

          {/* Кнопки управления */}
          <div className="flex items-center gap-3">
            <button className="flex h-10 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 text-sm font-semibold text-white transition-all hover:bg-white/10">
              <Settings size={16} />
              Настройки
            </button>
            <button
              className="flex h-10 items-center justify-center gap-2 rounded-full border border-white/10 bg-transparent px-4 text-sm font-semibold text-red-400 transition-all hover:border-red-500/30 hover:bg-red-500/10"
              onClick={() => signOut({ callbackUrl: '/'})}
            >
              <LogOut size={16} />
              Выйти
            </button>
          </div>
        </div>

        {/* Статистика */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
            <Clock size={20} className="mb-2 text-fuchsia-400" />
            <span className="text-2xl font-bold">128</span>
            <span className="text-xs text-white/50">Часов прослушано</span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
            <ListMusic size={20} className="mb-2 text-violet-400" />
            <span className="text-2xl font-bold">14</span>
            <span className="text-xs text-white/50">Плейлистов</span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
            <Disc3 size={20} className="mb-2 text-blue-400" />
            <span className="text-2xl font-bold">1 248</span>
            <span className="text-xs text-white/50">Треков в медиатеке</span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
            <Star size={20} className="mb-2 text-yellow-400" />
            <span className="text-2xl font-bold">7</span>
            <span className="text-xs text-white/50">Подписок</span>
          </div>
        </div>

        {/* Навигация по вкладкам */}
        <div className="mt-10 flex items-center gap-8 border-b border-white/10">
          <button className="relative pb-4 text-sm font-semibold text-white">
            Недавно прослушано
            <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-fuchsia-500" />
          </button>
          <button className="pb-4 text-sm font-medium text-white/50 transition-colors hover:text-white">
            Плейлисты
          </button>
          <button className="pb-4 text-sm font-medium text-white/50 transition-colors hover:text-white">
            Любимые треки
          </button>
        </div>

        {/* Список треков (История) */}
        <div className="mt-6 flex flex-col gap-2">

          {/* Заголовок таблицы */}
          <div className="grid grid-cols-[auto_1fr_1fr_auto] gap-4 px-4 py-2 text-xs font-medium uppercase tracking-wider text-white/40">
            <span className="w-8 text-center">#</span>
            <span>Название</span>
            <span>Альбом</span>
            <span className="pr-12 text-right">Время</span>
          </div>

          {/* Строки треков */}
          {[1, 2, 3, 4, 5].map((item, idx) => (
            <div
              key={item}
              className="group grid grid-cols-[auto_1fr_1fr_auto] items-center gap-4 rounded-xl px-4 py-2 transition-colors hover:bg-white/5"
            >
              {/* Номер / Кнопка Play */}
              <div className="flex w-8 items-center justify-center">
                <span className="text-sm text-white/40 group-hover:hidden">{idx + 1}</span>
                <button className="hidden text-white group-hover:block">
                  <Play size={16} fill="currentColor" />
                </button>
              </div>

              {/* Обложка и название */}
              <div className="flex items-center gap-3 truncate">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md">
                  <Image src={`https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=100&h=100&fit=crop&q=${idx + 1}`} alt="" fill className="object-cover" />
                </div>
                <div className="flex flex-col truncate">
                  <span className="truncate text-sm font-semibold text-white">Neon Skyline {idx + 1}</span>
                  <span className="truncate text-xs text-white/50">Aurora Waves</span>
                </div>
              </div>

              {/* Альбом */}
              <div className="truncate text-sm text-white/50">
                Synthwave Dreams
              </div>

              {/* Время + Действия */}
              <div className="flex items-center justify-end gap-4 pr-2">
                <span className="text-sm tabular-nums text-white/40">3:42</span>
                <button className="text-white/40 opacity-0 transition-opacity hover:text-white group-hover:opacity-100">
                  <MoreHorizontal size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Кнопка "Показать все" */}
        <div className="mt-8 flex justify-center">
          <button className="rounded-full border border-white/10 bg-white/5 px-6 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white">
            Показать больше
          </button>
        </div>

      </div>
    </div>
  )
}