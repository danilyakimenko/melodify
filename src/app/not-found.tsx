import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <span className="text-6xl font-black tracking-tighter bg-gradient-to-r from-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
        404
      </span>
      <h2 className="mt-4 text-2xl font-bold">Страница не найдена</h2>
      <p className="mt-2 max-w-sm text-sm text-white/50">
        Возможно, страница была удалена или вы перешли по неверной ссылке.
      </p>
      <Link
        href="/"
        className="group mt-8 flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-all hover:bg-fuchsia-400"
      >
        <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
        Вернуться на главную
      </Link>
    </div>
  )
}