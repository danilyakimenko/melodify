
import { Disc3 } from 'lucide-react'
import { Section } from '@/src/shared/ui/Section'
import { getLikedTracks } from '@/src/services/liked/getLikedTracks'
import { LikedTracksGrid } from '@/src/features/LikedTracksGrid'
import { getLikedTracksIds } from '@/src/services/liked/getLikedTracksIds'


export default async function UserTracksPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const likedTracks = await getLikedTracks(id)
  const likedTracksIds = await getLikedTracksIds(id)


  return (
    <main className="relative min-h-screen text-white">
      <div className="container mx-auto px-4 pt-10 pb-36 md:px-8">
        <Section title="Любимые треки" icon={Disc3}>
          {likedTracks.length === 0 ? (
            <p className="text-sm text-white/50">Пока нет любимых треков</p>
          ) : (
            <LikedTracksGrid tracks={likedTracks} likedTracksIds={likedTracksIds} />
          )}
        </Section>
      </div>
    </main>
  )
}