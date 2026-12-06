'use client'

import { Track } from '@/src/shared/api/tracks'
import Image from 'next/image'
import { cn } from '@/src/shared/lib/utils'


type TrackCardProps = {
  className?: string
  track: Track
  onTrackCardClick: () => void
}

export const TrackCard = ({ className, track, onTrackCardClick }: TrackCardProps) => {
  return (
    <div
      className={cn("w-50 flex flex-col items-center p-3 h-full gap-2 rounded-md hover:bg-gray-500", className)} onClick={onTrackCardClick}
    >
      <Image
        className="rounded-md w-40 h-40 object-cover"
        src={track.image}
        width={160}
        height={160}
        alt=""
      />
      <div className="flex flex-col w-full gap-2 cursor-pointer">
        <h2>{track.title}</h2>
        <h3>{track.author}</h3>
      </div>
    </div>
  )
}