'use client'

import { usePlayerStore } from '@/src/services/player/usePlayerStore'

export const DynamicBackground = () => {
  const { currentTrack } = usePlayerStore()

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {currentTrack ? (
        <div
          className="absolute inset-0 opacity-50 blur-[2px] transition-all duration-1000 ease-in-out scale-110 bg-center bg-cover"
          style={{ backgroundImage: `url(${currentTrack.image})` }}
        />
      ) : (
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-fuchsia-900/40 via-[#0a0a0a] to-[#0a0a0a]" />
      )}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[50px]" />
    </div>
  )
}