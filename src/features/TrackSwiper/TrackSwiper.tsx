'use client'

import { Music } from 'lucide-react'
import { CardSwiper } from '@/src/features/CardSwiper'
import { Track } from '@/src/services/tracks/tracks'
import { TrackCard } from '@/src/features/TrackCard'

export const TrackSwiper = ({ tracks }: { tracks: Track[] }) => (
  <CardSwiper
    title="Треки"
    icon={Music}
    items={tracks}
    getKey={(track) => track.id}
    renderItem={(track) => <TrackCard track={track} />}
  />
)