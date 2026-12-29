
import { Disc3 } from 'lucide-react'
import { getLikedAlbums } from '@/src/services/liked/getLikedAlbums'
import { AlbumCard } from '@/src/features/AlbumCard'
import { Section } from '@/src/shared/ui/Section'

export default async function UserAlbumsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const likedAlbums = await getLikedAlbums(id)

  return (
    <main className="relative min-h-screen text-white">
      <div className="container mx-auto px-4 pt-10 pb-36 md:px-8">
        <Section title="Любимые альбомы" icon={Disc3}>
          {likedAlbums.length === 0 ? (
            <p className="text-sm text-white/50">Пока нет любимых альбомов</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {likedAlbums.map((album) => (
                <AlbumCard key={album.id} album={album} variant="card" />
              ))}
            </div>
          )}
        </Section>
      </div>
    </main>
  )
}