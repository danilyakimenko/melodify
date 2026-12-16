'use client'

import { Pause, Play } from 'lucide-react'

interface Props {
  isPlaying: boolean,
  onClick: () => void,
  disabled: boolean,
}

export const PlayButton = ({ isPlaying, onClick, disabled }:Props) => (
      <button
        onClick={onClick}
        disabled={disabled}
        className="group flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition-all
               hover:scale-105 hover:bg-fuchsia-400 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:bg-white"
      >
        {isPlaying ? (
          <Pause size={22} fill="currentColor" className="text-black" />
        ) : (
          <Play size={22} fill="currentColor" className="ml-[2px] text-black" />
        )}
      </button>
      )
