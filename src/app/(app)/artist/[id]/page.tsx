import { z } from 'zod'
import Image from 'next/image'
import {
  MoreHorizontal,
  TrendingUp,
  Users,
  Globe, Heart,
} from 'lucide-react'
import { notFound, redirect } from 'next/navigation'
import { getArtistById } from '@/src/services/artists/getArtistById'
import { getTracksByArtistId } from '@/src/services/tracks/getTracksByArtistId'
import { TracksList } from '@/src/features/TracksList'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'
import { getLikedTracksIds } from '@/src/services/liked/getLikedTracksIds'
import { PlayQueueButton } from '@/src/features/PlayQueueButton'
import { formatWebsite } from '@/src/shared/lib/formatWebsite'
import { ArtistSocials } from '@/src/features/ArtistSocials'
import { LikeArtistButton } from '@/src/features/LikeArtistButton'
import { isArtistLiked } from '@/src/services/liked/isArtistLiked'
import { ShareButton } from '@/src/features/ShareButton'
import { AlbumSwiper } from '@/src/features/AlbumSwiper'
import { getAlbumsFromArtist } from '@/src/services/albums/getAlbumsFromArtist'
import { TrackSwiper } from '@/src/features/TrackSwiper'
import { pluralizeTracks } from '@/src/shared/lib/pluralize'
import Link from 'next/link'

const socialSchema = z.object({ name: z.string(), url: z.string() })
const socialsSchema = z.array(socialSchema)

export default async function ArtistPage({ params }: { params: Promise<{ id: string}>}) {
  const { id } = await params
  const session =  await getServerSession(authOptions)
  const userId = session?.user?.id
  if (!userId) redirect('/login')

  const [artist, tracks, likedTracks] = await Promise.all([
    getArtistById(id),
    getTracksByArtistId(id),
    getLikedTracksIds(userId),
  ])

  if (!artist) notFound()

  const albumsFromArtist = await getAlbumsFromArtist(artist?.id)
  const parsedSocials = socialsSchema.safeParse(artist.socials ?? [])
  const socials = parsedSocials.success ? parsedSocials.data : []
  const isLiked = userId ? await isArtistLiked(userId, artist.id) : false
  const likedArtistTracks = tracks.filter((t) => likedTracks.has(t.id))
  const likedCount = likedArtistTracks.length

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] text-white pb-32">

      {/* 1. Динамический фон от аватара артиста */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {artist.image && (
          <div
            className="absolute inset-0 opacity-50 blur-[100px] scale-110 bg-center bg-cover"
            style={{
              backgroundImage: `url(${artist.image})`,
            }}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* 2. Основной контент */}
      <div className="relative z-10 container mx-auto max-w-6xl px-4 py-12 md:px-8">

        {/* Шапка артиста */}
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-end">

          {/* Аватар */}
          <div className="relative h-56 w-56 shrink-0 overflow-hidden rounded-full border-4 border-white/10 shadow-2xl md:h-64 md:w-64">
            <Image
              src={artist.image ?? '/images/Default_Avatar.png'}
              alt={artist.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Инфо */}
          <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">

            {/* Жанры */}
            <div className="mb-3 flex flex-wrap items-center justify-center gap-2 md:justify-start">
              {artist.genres.map((genre) => (
                <span
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70"
                  key={genre}
                >
                  {genre}
              </span>
              ))}
            </div>

            <h1 className="text-4xl font-black tracking-tight sm:text-6xl md:text-7xl">
              {artist.name}
            </h1>

            {/* Статистика */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-white/70 md:justify-start">
              <span className="flex items-center gap-1.5">
                <Globe size={16} className="text-fuchsia-400" />
                {artist.country}
              </span>
              <span className="flex items-center gap-1.5">
                <TrendingUp size={16} className="text-fuchsia-400" />
                {new Intl.NumberFormat('ru-RU').format(artist.monthlyListeners)} слушателей в месяц
              </span>
              <span className="flex items-center gap-1.5">
                <Users size={16} className="text-violet-400" />
                {new Intl.NumberFormat('ru-RU').format(artist.followers)} подписчиков
              </span>
            </div>

            {/* Кнопки действий */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <PlayQueueButton tracks={tracks} queueId={artist.id} />

             <LikeArtistButton artistId={artist.id} isLiked={isLiked} />

              <ShareButton artistId={artist.id} />

              <button className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                <MoreHorizontal size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Информация об артисте */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">

          {/* Биография + страна */}
          <div className="col-span-1 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md md:col-span-2">
            <h2 className="mb-4 text-xl font-bold text-white">О исполнителе</h2>
            <p className="text-sm leading-relaxed text-white/70">{artist.bio}</p>
          </div>

          {/* Детали */}
          <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/40">
              Детали
            </h3>

            {artist.website && (
            <a
              href={artist.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-fuchsia-400"
            >
              <Globe size={16} />
              {formatWebsite(artist.website)}
            </a>
            )}
            {/* Соцсети — иконки-ссылки */}
            <ArtistSocials socials={socials} />
          </div>
        </div>

        {/* Популярные треки + блок «Вам понравилось» */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold tracking-tight">Популярные треки</h2>
            </div>
            <TracksList tracks={tracks} likedTracks={likedTracks} columnName="listeners" />
          </div>

          {likedCount > 0 && (
            <aside className="flex flex-col gap-4">
              <h3 className="text-lg font-bold text-white">Вам понравилось</h3>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                <div className="relative h-16 w-16 shrink-0">
                  <Link href={`${artist?.id}/liked`} title={artist?.name}>
                  <div className="relative h-full w-full overflow-hidden rounded-full border border-white/10">
                      <Image
                        src={artist.image ?? '/images/Default_Avatar.png'}
                        alt={artist.name}
                        fill
                        className="object-cover"
                      />
                  </div>

                  {/* Сердечко в правом нижнем углу */}
                  <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#1a1a1a] ring-2 ring-[#1a1a1a]">
                    <Heart size={14} fill="currentColor" className="text-fuchsia-400" />
                  </span>
                  </Link>
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    <Link
                      className="hover:underline"
                      href={`${artist?.id}/liked`}
                      title={artist?.name}
                    >
                      {likedCount} {pluralizeTracks(likedCount)}
                    </Link>
                  </p>
                  <p className="truncate text-xs text-white/50">от {artist.name}</p>
                </div>
              </div>
            </aside>
          )}
        </div>

        {/* Альбомы */}
        <div className="mt-12">
          <AlbumSwiper albums={albumsFromArtist} />
        </div>

        {/* Треки */}
        <div className="mt-12">
          <TrackSwiper title="Треки" tracks={tracks} />
        </div>
      </div>
    </div>
  )
}