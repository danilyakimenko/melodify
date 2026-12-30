// PlaylistCard.tsx
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, Play } from 'lucide-react'
import { PlaylistTabItem } from '@/src/features/LibrarySidebar/ui/LibraryList/LibraryTabs'
import { PlaylistCardPlayButton } from '@/src/features/PlaylistCardPlayButton'

interface Props {
  playlist: PlaylistTabItem
  variant?: 'row' | 'card'
}

export const PlaylistCard = ({ playlist, variant = 'row' }: Props) => {
  const subtitle = `Плейлист • ${playlist.author.name}`
  const href = playlist.isLikedSongs ? '/liked' : `/playlist/${playlist.id}`

  if (variant === 'card') {
    return (
      <Link
        href={href}
        className="group relative flex flex-col gap-3 rounded-2xl border border-white/5 bg-white/5 p-3 transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 hover:border-white/10"
      >
        <div className="relative aspect-square w-full overflow-hidden rounded-xl">
          {playlist.isLikedSongs && !playlist.image ? (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-fuchsia-600 to-violet-700">
              <Heart fill="currentColor" className="text-white/90" />
            </div>
          ) : (
            <Image
              src={playlist.image ?? '/images/Default_Track.jpg'}
              alt={playlist.title}
              fill
              sizes="(max-width: 768px) 50vw, 20vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          )}
          <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-fuchsia-500 text-white opacity-0 shadow-lg transition-all group-hover:translate-y-0 group-hover:opacity-100">
            <PlaylistCardPlayButton
              playlistId={playlist.id}
              isLikedSongs={playlist.isLikedSongs}
              userId={playlist.authorId}
              mode="transparent"
            />
          </div>
        </div>

        <div className="flex flex-col gap-0.5 px-1 overflow-hidden">
          <h3 className="truncate text-sm font-semibold text-white">{playlist.title}</h3>
          <span className="truncate text-xs text-white/50">{subtitle}</span>
        </div>
      </Link>
    )
  }

  // variant === 'row'
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white/10"
    >
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md">
        {playlist.isLikedSongs && !playlist.image ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-fuchsia-600 to-violet-700">
            <Heart fill="currentColor" className="text-white/90" />
          </div>
        ) : (
          <Image
            src={playlist.image ?? '/images/Default_Track.jpg'}
            alt={playlist.title}
            fill
            sizes="(max-width: 768px) 50vw, 20vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
          <PlaylistCardPlayButton
            playlistId={playlist.id}
            isLikedSongs={playlist.isLikedSongs}
            userId={playlist.authorId}
            mode="transparent"
          />
        </div>
      </div>

      <div className="flex min-w-0 flex-col">
        <span className="truncate text-sm font-semibold text-white">{playlist.title}</span>
        <span className="truncate text-xs text-white/50">{subtitle}</span>
      </div>
    </Link>
  )
}