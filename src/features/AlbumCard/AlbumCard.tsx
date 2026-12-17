import { Album } from '@/src/services/albums/album'
import { AlbumContextMenu } from '@/src/features/AlbumContextMenu'
import Link from 'next/link'
import Image from 'next/image'
import { ListMusic } from 'lucide-react'

interface Props {
  album: Album,
}
export const AlbumCard = ({ album }:Props) => {
  return (
    <AlbumContextMenu key={album.id}>
      <Link
        key={album.id}
        href={`/album/${album.id}`}
        className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white/10"
      >
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
          <Image src={album.image} alt={album.title} fill className="object-cover" />
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
            <ListMusic size={18} className="text-white" />
          </div>
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold text-white">{album.title}</span>
          <span className="truncate text-xs text-white/50">{album.year} • {album.artist}</span>
        </div>
      </Link>
    </AlbumContextMenu>
  )
}