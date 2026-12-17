import { ReactNode } from 'react'
import { LucideIcon } from 'lucide-react'
import { cn } from '@/src/shared/lib/utils'

interface SectionProps {
  title: string
  icon?: LucideIcon
  iconClassName?: string
  children: ReactNode
  className?: string
}

export const Section = ({
  title,
  icon: Icon,
  iconClassName,
  children,
  className,
}: SectionProps) => {
  return (
    <section className={cn("w-full", className)}>
      {/* Заголовок секции */}
      <div className="mb-6 flex items-center gap-2">
        {Icon && <Icon className={cn("text-fuchsia-400", iconClassName)} size={24} />}
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      </div>

      {/* Контент секции */}
      {children}
    </section>
  )
}