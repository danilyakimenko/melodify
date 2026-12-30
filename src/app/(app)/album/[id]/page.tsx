import Image from 'next/image'
import Link from 'next/link'
import {
  MoreHorizontal,
  Share2,
  Disc3,
} from 'lucide-react'
import { getAlbumById } from '@/src/services/albums/getAlbumById'
import { notFound, redirect } from 'next/navigation'
import { getTracksFromAlbum } from '@/src/services/tracks/getTracksFromAlbum'
import { TracksList } from '@/src/features/TracksList'
import { PlayQueueButton } from '@/src/features/PlayQueueButton'
import { formatTotalDurationWithSeconds, parseDuration } from '@/src/shared/lib/duration'
import { LikeAlbumButton } from '@/src/features/LikeAlbumButton'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'
import { isAlbumLiked } from '@/src/services/liked/isAlbumLiked'
import { getLikedTrackById } from '@/src/services/liked/getLikedTrackById'
import { getLikedTracks } from '@/src/services/liked/getLikedTracks'
import { getLikedTracksIds } from '@/src/services/liked/getLikedTracksIds'

export default async function AlbumPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const session = await getServerSession(authOptions)
  const userId = session?.user?.id

  if (!userId) redirect('/login')

  const [album, tracksFromAlbum] = await Promise.all([getAlbumById(id) , getTracksFromAlbum(id)])

  if (!album) notFound()

  const isLiked = userId ? await isAlbumLiked(userId, album.id) : false
  const likedTracks = await getLikedTracksIds(userId)

  const totalDuration = tracksFromAlbum.reduce((
    sum, track
  ) => sum + parseDuration(track.duration), 0)

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] text-white">

      {/* 1. Динамический фон от обложки */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {album.image && (
          <div
            className="absolute inset-0 opacity-80 blur-[40px] transition-all duration-1000 ease-in-out scale-110 bg-center bg-cover"
            style={{
              backgroundImage: `url(${album.image})`,
            }}
          />
        )}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[50px]" />
      </div>

      {/* 2. Основной контент */}
      <div className="relative z-10 container mx-auto max-w-6xl px-4 py-12 md:px-8">

        {/* Шапка альбома */}
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-end">

          {/* Обложка */}
          <div className="relative h-56 w-56 shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-2xl md:h-64 md:w-64">
            <Image
              src={album.image ?? '/images/Default_Track.jpg'}
              alt={album.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Инфо */}
          <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">

            <div className="mb-3 flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-fuchsia-400">
              <Disc3 size={14} />
              <span>Альбом</span>
            </div>

            <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              {album.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-white/70 md:justify-start">
              <Link href={`/artist/${album.artistId}`} className="flex items-center gap-1 font-semibold text-white hover:underline">
                {album.artist.name}
              </Link>
              <span>•</span>
              <span>{album.year}</span>
              <span>•</span>
              <span>
                {tracksFromAlbum.length}{' '}
                {tracksFromAlbum.length === 1 ? 'трек' : 'трека'},{' '}
                {formatTotalDurationWithSeconds(totalDuration)}
              </span>
            </div>

            {/* Кнопки действий */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <PlayQueueButton tracks={tracksFromAlbum} queueId={album.id} />

              <LikeAlbumButton albumId={album.id} isLiked={isLiked} />

              <button className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                <Share2 size={18} />
              </button>

              <button className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                <MoreHorizontal size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Описание альбома */}
        {album.description && (
          <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/40">
              Описание
            </h2>
            <p className="text-sm leading-relaxed text-white/70">
              {album.description}
            </p>
          </div>
        )}

        {/* Список треков альбома */}
        <div className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Треки</h2>
          </div>

          <TracksList tracks={tracksFromAlbum} likedTracks={likedTracks} columnName="artist" />
        </div>

      </div>
    </div>
  )
}