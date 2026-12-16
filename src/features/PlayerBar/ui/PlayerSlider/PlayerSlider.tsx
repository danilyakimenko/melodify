import { cn } from '@/src/shared/lib/utils'
import React from 'react'

type PlayerSliderProps = {
  value: number
  max: number
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  disabled?: boolean
  className?: string
  color?: 'white' | 'fuchsia'
}

export const PlayerSlider = ({ value, max, onChange, disabled, className, color = 'white' }: PlayerSliderProps) => {
  // Вычисляем процент заполнения
  const progress = max ? (value / max) * 100 : 0

  // Выносим цвет в переменную
  const barColor = color === 'fuchsia' ? 'bg-fuchsia-400 shadow-[0_0_10px_rgba(232,121,249,0.5)]' : 'bg-white group-hover:bg-fuchsia-400'

  return (
    <div className={cn("group relative flex h-4 flex-1 items-center", className)}>
      {/* Фон */}
      <div className="absolute h-1.5 w-full rounded-full bg-white/10" />

      {/* Заполнение */}
      <div
        className={cn("absolute h-1.5 rounded-full transition-all", barColor)}
        style={{ width: `${progress}%` }}
      />

      {/* Сам инпут (прозрачный) */}
      <input
        type="range"
        min={0}
        max={max}
        step={0.01}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className="absolute h-4 w-full cursor-pointer appearance-none bg-transparent disabled:cursor-default
          [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white
          [&::-webkit-slider-thumb]:opacity-0 group-hover:[&::-webkit-slider-thumb]:opacity-100
          [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:rounded-full
          [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white
          [&::-moz-range-thumb]:opacity-0 group-hover:[&::-moz-range-thumb]:opacity-100"
      />
    </div>
  )
}