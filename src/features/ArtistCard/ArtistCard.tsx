import Link from 'next/link'
import Image from 'next/image'
import { Play } from 'lucide-react'
import { ArtistContextMenu } from '@/src/features/ArtistContextMenu'
import { ArtistTabItem } from '@/src/features/LibrarySidebar/ui/LibraryList/LibraryTabs'
import { ArtistCardPlayButton } from '@/src/features/ArtistCardPlayButton'

interface Props {
  artist: ArtistTabItem
  variant: 'row' | 'card'
}

export const ArtistCard = ({ artist, variant = 'row' }: Props) => {
  const subtitle = `${artist.country} • ${artist.genres.join(' ')}`

  if (variant === 'card') {
    return (
      <ArtistContextMenu artist={artist}>
        <Link
          href={`/artist/${artist.id}`}
          className="group relative flex flex-col gap-3 rounded-2xl border border-white/5 bg-white/5 p-3 transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 hover:border-white/10"
        >
          <div className="relative aspect-square w-full overflow-hidden rounded-xl">
            <Image
              src={artist.image ?? '/images/Default_Avatar.png'}
              alt={artist.name}
              fill
              sizes="(max-width: 768px) 50vw, 20vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-fuchsia-500 text-white opacity-0 shadow-lg transition-all group-hover:translate-y-0 group-hover:opacity-100">
              <Play size={18} fill="currentColor" className="ml-0.5" />
            </div>
          </div>

          <div className="flex flex-col gap-0.5 px-1 overflow-hidden">
            <h3 className="truncate text-sm font-semibold text-white">{artist.name}</h3>
            <span className="truncate text-xs text-white/50">{subtitle}</span>
          </div>
        </Link>
      </ArtistContextMenu>
    )
  }

  // variant === 'row'
  return (
    <ArtistContextMenu artist={artist}>
      <Link
        href={`/artist/${artist.id}`}
        className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white/10"
      >
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md">
          <Image
            src={artist.image ?? '/images/Default_Avatar.png'}
            alt={artist.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
            <ArtistCardPlayButton artistId={artist.id} mode="transparent" />
          </div>
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold text-white">{artist.name}</span>
          <span className="truncate text-xs text-white/50">Артист</span>
        </div>
      </Link>
    </ArtistContextMenu>
  )
}