// "3:42" -> 222
export const parseDuration = (duration: string | null | undefined): number => {
  if (!duration) return 0
  const [minutes, seconds] = duration.split(':').map(Number)
  if (Number.isNaN(minutes) || Number.isNaN(seconds)) return 0
  return minutes * 60 + seconds
}

// 222 -> "3:42"
export const formatDuration = (totalSeconds: number): string => {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

// 6660 -> "1 ч 51 мин" / 2700 -> "45 мин"
export const formatTotalDuration = (totalSeconds: number): string => {
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  if (hours > 0) return `${hours} ч ${minutes} мин`
  return `${minutes} мин`
}

export const formatTotalDurationWithSeconds = (totalSeconds: number): string => {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return '0 сек'
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = Math.floor(totalSeconds % 60)

  const parts: string[] = []
  if (hours > 0) parts.push(`${hours} ч`)
  if (minutes > 0 || hours > 0) parts.push(`${minutes} мин`)
  parts.push(`${seconds} сек`)
  return parts.join(' ')
}
