import Link from 'next/link'
import { Disc3, Heart } from 'lucide-react'
import { getServerSession } from 'next-auth'
import { notFound, redirect } from 'next/navigation'
import { authOptions } from '@/src/shared/api/authOptions'

import { getArtistById } from '@/src/services/artists/getArtistById'
import { TracksList } from '@/src/features/TracksList'
import { AlbumCard } from '@/src/features/AlbumCard'
import { getLikedTracksFromArtist } from '@/src/services/liked/getLikedTracksFromArtist'
import { getLikedAlbumsFromArtist } from '@/src/services/liked/getLikedAlbumsFromArtist'
import { ArtistCardPlayButton } from '@/src/features/ArtistCardPlayButton'


export default async function ArtistLikedTracksPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id

  if (!userId) redirect('/login')

  const [likedTracks, likedAlbums, artist] = await Promise.all([
    getLikedTracksFromArtist(userId, id),
    getLikedAlbumsFromArtist(userId, id),
    getArtistById(id),
  ])

  if (!artist) notFound()

  const likedTracksIds = new Set(likedTracks.map((t) => t.id))

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] text-white pb-32">
      {/* Динамический фон */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {artist?.image && (
          <div
            className="absolute inset-0 scale-110 bg-cover bg-center opacity-40 blur-[100px]"
            style={{ backgroundImage: `url(${artist.image})` }}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 container mx-auto max-w-6xl px-4 py-10 md:px-8">
        {/* Шапка подстраницы */}
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-4">
            <ArtistCardPlayButton artistId={artist.id} />

            <div>
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-fuchsia-400">
                <Heart size={14} fill="currentColor" />
                Коллекция
              </span>
              <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
                Любимые треки артиста<br/> {artist?.name}
              </h1>
            </div>
          </div>

          <Link
            href={`/artist/${id}`}
            className="self-start rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white sm:self-auto"
          >
            Назад
          </Link>
        </div>

        {/* Список любимых треков */}
        <section>
          {likedTracks.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
              <p className="text-sm text-white/50">
                Пока нет любимых треков этого артиста
              </p>
            </div>
          ) : (
            <>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Треки</h2>
                <span className="text-xs font-medium text-white/40">
                  {likedTracks.length} трек
                </span>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                <TracksList
                  tracks={likedTracks}
                  likedTracks={likedTracksIds}
                  columnName="album"
                  initialCount={10}
                />
              </div>
            </>
          )}
        </section>

        {/* Любимые релизы (альбомы) */}
        {likedAlbums.length > 0 && (
          <section className="mt-16">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Disc3 className="text-fuchsia-400" size={24} />
                <h2 className="text-2xl font-bold tracking-tight">Любимые релизы</h2>
              </div>
              <span className="text-xs font-medium text-white/40">
                {likedAlbums.length} релиз
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {likedAlbums.map((album) => (
                <AlbumCard key={album.id} album={album} variant="card" />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}