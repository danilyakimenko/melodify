import Link from 'next/link'
import Image from 'next/image'
import { ListMusic } from 'lucide-react'
import { ArtistContextMenu } from '@/src/features/ArtistContextMenu'
import { Artist } from '@/src/services/artists/artist'

interface Props {
  artist: Artist,
}

export const ArtistCard = ({ artist }:Props) => {
  return (
    <ArtistContextMenu key={artist.id}>
      <Link
        key={artist.id}
        href={`/artist/${artist.id}`}
        className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white/10"
      >
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
          <Image src={artist.image} alt={artist.name} fill className="object-cover" />
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
            <ListMusic size={18} className="text-white" />
          </div>
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold text-white">{artist.name}</span>
          <span className="truncate text-xs text-white/50">{artist.country} • {artist.genres.join(' ')}</span>
        </div>
      </Link>
    </ArtistContextMenu>
  )
}