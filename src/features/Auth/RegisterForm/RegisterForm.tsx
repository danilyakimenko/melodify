'use client'

import { useState } from 'react'

import { User, Mail, Lock, ArrowRight } from 'lucide-react'
import { AuthForm } from '@/src/features/Auth/AuthForm'
import { AuthField } from '@/src/features/Auth/AuthField'
import { AuthGithubButton } from '@/src/features/Auth/AuthGithubButton'
import { AuthSwitchLink } from '@/src/features/Auth/AuthSwitchLink'

export const RegisterForm = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      // Здесь будет логика регистрации (например, Server Action / POST /api/register)
      // await registerUser({ name, email, password })
      await new Promise((resolve) => setTimeout(resolve, 1000))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthForm>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <AuthField
          id="name"
          label="Имя"
          type="text"
          placeholder="Как вас зовут?"
          icon={<User size={18} />}
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          required
        />

        <AuthField
          id="email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          icon={<Mail size={18} />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />

        <AuthField
          id="password"
          label="Пароль"
          type="password"
          placeholder="••••••••"
          icon={<Lock size={18} />}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          required
        />

        {/* Кнопка отправки */}
        <button
          type="submit"
          disabled={isLoading}
          className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-semibold text-black transition-all hover:bg-fuchsia-400 disabled:opacity-70"
        >
          {isLoading ? 'Создание...' : 'Зарегистрироваться'}
          {!isLoading && (
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          )}
        </button>
      </form>

      {/* Разделитель */}
      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs text-white/40">или</span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      {/* GitHub */}
      <AuthGithubButton />

      {/* Ссылка на вход */}
      <AuthSwitchLink
        text="Уже есть аккаунт?"
        linkText="Войти"
        href="/login"
      />
    </AuthForm>
  )
}