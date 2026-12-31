import { ListMusic } from 'lucide-react'
import { Section } from '@/src/shared/ui/Section'
import { getPlaylistsByUserId } from '@/src/services/playlists/getPlaylistsByUserId'
import { PlaylistCard } from '@/src/features/PlaylistCard'

export default async function UserPlaylistsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const playlists = await getPlaylistsByUserId(id)

  return (
    <main className="relative min-h-screen text-white">
      <div className="container mx-auto px-4 pt-10 pb-36 md:px-8">
        <Section title="Любимые плейлисты" icon={ListMusic}>
          {playlists.length === 0 ? (
            <p className="text-sm text-white/50">Пока нет любимых плейлистов</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {playlists.map((playlist) => (
                <PlaylistCard key={playlist.id} playlist={playlist} variant="card" />
              ))}
            </div>
          )}
        </Section>
      </div>
    </main>
  )
}