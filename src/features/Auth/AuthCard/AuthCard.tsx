import { Music2 } from 'lucide-react'

interface Props {
  title: string
  subtitle?: string
  children: React.ReactNode
}

export const AuthCard = ({ title, subtitle, children }: Props) => {
  return (
    <div className="flex w-full max-w-md flex-col">
      {/* Шапка */}
      <div className="mb-8 flex flex-col items-center text-center">
        <span
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-violet-600 shadow-lg shadow-fuchsia-500/30"
        >
          <Music2 size={24} className="text-white" />
        </span>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        {subtitle && (
          <p className="mt-2 text-sm text-white/60">{subtitle}</p>
        )}
      </div>

      {/* Контент (форма) */}
      <div className="w-full">{children}</div>
    </div>
  )
}