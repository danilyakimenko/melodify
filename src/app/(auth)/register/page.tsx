'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Music2, Mail, Lock, User, ArrowRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { signIn } from 'next-auth/react'

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Здесь будет логика отправки данных на сервер
    setTimeout(() => setIsLoading(false), 1500)
  }

  return (
    // 1. Глобальный фон с градиентом (как на главной)
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0a0a0a] px-4 py-12 text-white selection:bg-fuchsia-500/30">

      {/* Фоновые пятна (свечение) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-[20%] -left-[10%] h-[50%] w-[50%] rounded-full bg-fuchsia-600/20 blur-[120px]"></div>
        <div className="absolute -bottom-[20%] -right-[10%] h-[50%] w-[50%] rounded-full bg-violet-600/20 blur-[120px]"></div>
      </div>

      {/* 2. Карточка регистрации (Стекло) */}
      <div className="relative z-10 w-full max-w-md">

        {/* Логотип и заголовок */}
        <div className="mb-8 flex flex-col items-center text-center">
          <Link
            href="/public"
            className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-violet-600 shadow-lg shadow-fuchsia-500/30 transition-transform hover:scale-105"
          >
            <Music2 size={24} className="text-white" />
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">Создать аккаунт</h1>
          <p className="mt-2 text-sm text-white/60">
            Присоединяйтесь к Melodify и наслаждайтесь музыкой
          </p>
        </div>

        {/* Форма */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-2xl sm:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">

            {/* Имя */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-white/80" htmlFor="name">
                Имя
              </label>
              <div className="relative">
                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  id="name"
                  type="text"
                  placeholder="Как вас зовут?"
                  className="w-full rounded-xl border border-white/10 bg-black/20 py-2.5 pl-10 pr-4 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-fuchsia-500/50 focus:bg-black/40 focus:ring-1 focus:ring-fuchsia-500/50"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-white/80" htmlFor="email">
                Email
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-black/20 py-2.5 pl-10 pr-4 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-fuchsia-500/50 focus:bg-black/40 focus:ring-1 focus:ring-fuchsia-500/50"
                  required
                />
              </div>
            </div>

            {/* Пароль */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-white/80" htmlFor="password">
                Пароль
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/10 bg-black/20 py-2.5 pl-10 pr-4 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-fuchsia-500/50 focus:bg-black/40 focus:ring-1 focus:ring-fuchsia-500/50"
                  required
                />
              </div>
            </div>

            {/* Кнопка отправки */}
            <button
              type="submit"
              disabled={isLoading}
              className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-semibold text-black transition-all hover:bg-fuchsia-400 disabled:opacity-70"
            >
              {isLoading ? 'Создание...' : 'Зарегистрироваться'}
              {!isLoading && <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />}
            </button>
          </form>

          {/* Разделитель */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs text-white/40">или</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <button
            type="button"
            onClick={() => signIn('github', { callbackUrl: '/' })}
            className="mb-6 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
          >
            <FaGithub size={20} />
             GitHub
          </button>

          {/* Ссылка на вход */}
          <p className="text-center text-sm text-white/60">
            Уже есть аккаунт?{' '}
            <Link href="/auth/login" className="font-medium text-fuchsia-400 hover:text-fuchsia-300 hover:underline">
              Войти
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}