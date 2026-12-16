import { Volume, Volume1, Volume2, VolumeX } from 'lucide-react'

type VolumeIconProps = {
  volume: number
  size?: number
  className?: string
}

export const VolumeIcon = ({ volume, size = 20, className }: VolumeIconProps) => {
  // Если звук выключен полностью
  if (volume === 0) return <VolumeX size={size} className={className} />

  // Если громкость низкая (до 33%)
  if (volume < 0.33) return <Volume size={size} className={className} />

  // Если громкость средняя (до 66%)
  if (volume < 0.66) return <Volume1 size={size} className={className} />

  // Если громкость высокая
  return <Volume2 size={size} className={className} />
}