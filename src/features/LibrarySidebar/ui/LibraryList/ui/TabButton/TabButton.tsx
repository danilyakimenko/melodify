import { cn } from '@/src/shared/lib/utils'

interface Props {
  text: string,
  isActive: boolean
  onClick: () => void
}

export const TabButton = ({ text, isActive, onClick }: Props) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full px-3 py-1 text-xs font-medium transition-colors",
        isActive
          ? "bg-white/10 text-white hover:bg-white/20"
          : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
      )}
    >
      {text}
    </button>
  )
}