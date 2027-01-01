import { Disc3 } from 'lucide-react'
import { Section } from '@/src/shared/ui/Section'
import { LikedTracksGrid } from '@/src/features/LikedTracksGrid'
import { getLikedTracksFromArtist } from '@/src/services/liked/getLikedTracksFromArtist'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'
import { redirect } from 'next/navigation'
import { getArtistById } from '@/src/services/artists/getArtistById'

export default async function ArtistLikedTracksPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id

  if(!userId) redirect('/login')

  const likedTracksFromArtist = await getLikedTracksFromArtist(userId, id)
  const artist = await getArtistById(id)

  return (
    <main className="relative min-h-screen text-white">
      <div className="container mx-auto px-4 pt-10 pb-36 md:px-8">
        <Section title={`Любимые треки артиста ${artist?.name}`} icon={Disc3}>
          {likedTracksFromArtist.length === 0 ? (
            <p className="text-sm text-white/50">Пока нет любимых треков</p>
          ) : (
            <LikedTracksGrid tracks={likedTracksFromArtist} />
          )}
        </Section>
      </div>
    </main>
  )
}