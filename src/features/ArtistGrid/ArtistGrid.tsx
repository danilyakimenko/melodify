import Link from 'next/link'
import Image from 'next/image'
import { MicVocal, Play } from 'lucide-react'
import { Section } from '@/src/shared/ui/Section'
import { Artist } from '@/src/services/artists/artist'

interface Props {
  artists: Artist[]
}

export const ArtistGrid = ({ artists }: Props) => {
  return (
    <Section title="Артисты" icon={MicVocal}>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {artists.map((artist) => (
          <Link
            key={artist.id}
            href={`/artist/${artist.id}`}
            className="group relative flex flex-col gap-3 rounded-2xl border border-white/5 bg-white/5 p-3 transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 hover:border-white/10"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-xl">
              <Image
                src={artist.image}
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
              <span className="truncate text-xs text-white/50">{artist.country} • {artist.genres.join(" ")}</span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  )
}