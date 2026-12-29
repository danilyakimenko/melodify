import { MicVocal } from 'lucide-react'
import { getLikedArtists } from '@/src/services/liked/getLikedArtists'
import { ArtistCard } from '@/src/features/ArtistCard'
import { Section } from '@/src/shared/ui/Section'

export default async function UserArtistsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const likedArtists = await getLikedArtists(id)

  return (
    <main className="relative min-h-screen text-white">
      <div className="container mx-auto px-4 pt-10 pb-36 md:px-8">
        <Section title="Любимые артисты" icon={MicVocal}>
          {likedArtists.length === 0 ? (
            <p className="text-sm text-white/50">Пока нет любимых артистов</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {likedArtists.map((artist) => (
                <ArtistCard key={artist.id} artist={artist} variant="card" />
              ))}
            </div>
          )}
        </Section>
      </div>
    </main>
  )
}