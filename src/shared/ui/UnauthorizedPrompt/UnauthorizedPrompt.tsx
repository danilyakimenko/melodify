import Link from 'next/link'
import { Headphones, ArrowRight, Music, ListMusic, Sparkles, CheckCircle2 } from 'lucide-react'


export const UnauthorizedPrompt = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#0a0a0a] px-4 py-12 text-white">

      {/* 1. Анимированный фон (Пятна) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="animate-blob-1 absolute -top-[10%] -left-[10%] h-[50vh] w-[50vw] rounded-full bg-fuchsia-600/40 blur-[100px] mix-blend-screen" />
        <div className="animate-blob-2 absolute -bottom-[10%] -right-[10%] h-[55vh] w-[55vw] rounded-full bg-violet-600/40 blur-[100px] mix-blend-screen" />
        <div className="animate-blob-3 absolute top-[20%] left-[20%] h-[45vh] w-[45vw] rounded-full bg-blue-600/30 blur-[110px] mix-blend-screen" />
      </div>

      {/* Затемняющий слой поверх призрачных карточек, чтобы текст читался лучше */}
      <div className="absolute inset-0 z-0 bg-black/50 backdrop-blur-[2px]" />

      {/* 3. Главная стеклянная панель */}
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center justify-between gap-12 overflow-hidden rounded-[2.5rem] border border-white/10 bg-black/40 px-6 py-12 shadow-2xl backdrop-blur-2xl sm:px-12 lg:flex-row lg:py-16">

        {/* Левая часть: Текст и кнопки */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          {/* Иконка */}
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-600 shadow-lg shadow-fuchsia-500/30">
            <Headphones size={32} className="text-white" />
          </div>

          <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-5xl">
            Музыка, которая <br />
            <span className="bg-gradient-to-r from-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
              всегда с тобой
            </span>
          </h1>

          <p className="mt-4 max-w-md text-base leading-relaxed text-white/60">
            Откройте для себя миллионы треков, создавайте свои плейлисты и наслаждайтесь любимыми исполнителями в высоком качестве.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href="/auth/register"
              className="group flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-black shadow-lg transition-all hover:scale-105 hover:bg-fuchsia-400"
            >
              Создать аккаунт
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/auth/login"
              className="flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/10"
            >
              Войти
            </Link>
          </div>
        </div>

        {/* Правая часть: Список преимуществ */}
        <div className="flex flex-1 flex-col gap-5 lg:pl-10 border-t border-white/10 pt-8 lg:border-l lg:border-t-0 lg:pt-0">
          <div className="flex items-start gap-4">
            <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10">
              <Music size={16} className="text-fuchsia-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Миллионы треков</h3>
              <p className="mt-1 text-xs text-white/50">Огромная библиотека музыки на любой вкус и настроение.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10">
              <ListMusic size={16} className="text-violet-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Личные плейлисты</h3>
              <p className="mt-1 text-xs text-white/50">Создавайте коллекции любимых песен и делитесь ими.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10">
              <Sparkles size={16} className="text-blue-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Умные рекомендации</h3>
              <p className="mt-1 text-xs text-white/50">Находите новую музыку, которая идеально вам подходит.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}