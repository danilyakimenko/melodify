'use client'

import { ListMusic } from 'lucide-react'
import { CardSwiper } from '@/src/features/CardSwiper'
import { Playlist } from '@prisma/client'
import { PlaylistCard } from '@/src/features/PlaylistCard'

interface Props {
  playlists: Playlist[]
  hideHeader?: boolean
}

export const PlaylistSwiper = ({ playlists, hideHeader = false }:Props ) => (
  <CardSwiper
    title="Плейлисты"
    hideHeader={hideHeader}
    icon={ListMusic}
    items={playlists}
    getKey={(playlist) => playlist.id}
    renderItem={(playlist) => <PlaylistCard playlist={playlist} variant="card" />}
  />
)

