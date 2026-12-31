import Image from 'next/image'
import { Settings, Star, Hash, Heart, GalleryVerticalEnd, Disc3, MicVocal, ListMusic } from 'lucide-react'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/shared/api/authOptions'
import { SignOutButton } from '@/src/features/SignOutButton'
import { getLikedTracks } from '@/src/services/liked/getLikedTracks'
import { TracksList } from '@/src/features/TracksList'
import { redirect } from 'next/navigation'
import { getUserCreatedAt } from '@/src/services/user/getUserCreatedAt'
import { getLikedAlbums } from '@/src/services/liked/getLikedAlbums'
import Link from 'next/link'
import { AlbumSwiper } from '@/src/features/AlbumSwiper'
import { getLikedArtists } from '@/src/services/liked/getLikedArtists'
import { ArtistSwiper } from '@/src/features/ArtistSwiper'
import { PlaylistSwiper } from '@/src/features/PlaylistSwiper'
import { getPlaylistsByUserId } from '@/src/services/playlists/getPlaylistsByUserId'

export default async function ProfilePage() {
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id

  if (!userId) redirect('/login')

  const [likedTracks, createdAt, likedAlbums, likedArtists, playlists] = await Promise.all([
    getLikedTracks(userId),
    getUserCreatedAt(userId),
    getLikedAlbums(userId),
    getLikedArtists(userId),
    getPlaylistsByUserId(userId)
  ])

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] text-white pb-40">

      {/* 1. Динамический фон (Пятна) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] h-[50vh] w-[50vw] animate-pulse rounded-full bg-fuchsia-600/20 blur-[120px] mix-blend-screen" />
        <div className="absolute -bottom-[20%] -right-[10%] h-[50vh] w-[50vw] animate-pulse rounded-full bg-violet-600/20 blur-[120px] mix-blend-screen" />
      </div>

      {/* Затемняющий слой */}
      <div className="absolute inset-0 z-0 bg-black/40 backdrop-blur-[2px]" />

      {/* 2. Основной контент */}
      <div className="relative z-10 container mx-auto max-w-5xl px-4 py-12 md:px-8">

        {/* Шапка профиля */}
        <div className="flex flex-col items-center gap-8 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl md:flex-row md:items-end md:justify-between md:p-10">

          <div className="flex flex-col items-center gap-6 md:flex-row md:items-end">
            {/* Аватар */}
            <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-[#0a0a0a] shadow-2xl">
              <Image
                src={session.user.image || '/images/Default_Avatar.png'}
                alt="Аватар пользователя"
                fill
                className="object-cover"
              />
            </div>

            {/* Инфо */}
            <div className="flex flex-col items-center md:items-start">
              <span className="text-xs font-medium uppercase tracking-wider text-fuchsia-400">Слушатель</span>
              <h1 className="mt-1 text-4xl font-black tracking-tight sm:text-5xl">{session.user.name ?? 'Без имени'}</h1>

              {/* Строка с ID, ником и датой */}
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-white/50">
                <span className="flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-xs">
                  <Hash size={12} className="text-fuchsia-400" />
                  ID: {userId}
                </span>
                {createdAt && (
                  <span>
                    Присоединился{' '}
                    {new Intl.DateTimeFormat('ru-RU', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    }).format(new Date(createdAt))}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Кнопки управления */}
          <div className="flex items-center gap-3">
            <button className="flex h-10 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 text-sm font-semibold text-white transition-all hover:bg-white/10">
              <Settings size={16} />
              Настройки
            </button>
            <SignOutButton />
          </div>
        </div>

        {/* Статистика */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link
            href={`/profile/${userId}/tracks`}
            className="group flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-colors hover:bg-white/10"
          >
            <Heart size={20} className="mb-2 text-violet-400" />
            <span className="text-2xl font-bold">{likedTracks.length}</span>
            <span className="text-xs text-white/50 group-hover:underline">Треков</span>
          </Link>

          <Link
            href={`/profile/${userId}/albums`}
            className="group flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-colors hover:bg-white/10"
          >
            <GalleryVerticalEnd size={20} className="mb-2 text-violet-400" />
            <span className="text-2xl font-bold">{likedAlbums.length}</span>
            <span className="text-xs text-white/50 group-hover:underline">Альбомов</span>
          </Link>

          <Link
            href={`/profile/${userId}/artists`}
            className="group flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-colors hover:bg-white/10"
          >
            <Star size={20} className="mb-2 text-yellow-400" />
            <span className="text-2xl font-bold">{likedArtists.length}</span>
            <span className="text-xs text-white/50 group-hover:underline">Артистов</span>
          </Link>
        </div>

        {/* Заголовок списка */}
        <div className="mt-12 mb-6 flex items-center gap-3">
          <Heart className="text-fuchsia-400" size={24} />
          <h2 className="text-2xl font-bold tracking-tight">Любимые треки</h2>
        </div>

        {/* Список треков (Любимые) */}
        <TracksList tracks={likedTracks} columnName="album" initialCount={10} />

        {/* Любимые плейлисты */}
        {likedAlbums.length > 0 && (
          <section className="mt-16">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ListMusic className="text-fuchsia-400" size={24} />
                <h2 className="text-2xl font-bold tracking-tight">Любимые плейлисты</h2>
              </div>
              <Link
                href={`/profile/${userId}/albums`}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                Показать все
              </Link>
            </div>
            <PlaylistSwiper hideHeader playlists={playlists} />
          </section>
        )}

        {/* Любимые альбомы */}
        {likedAlbums.length > 0 && (
          <section className="mt-16">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Disc3 className="text-fuchsia-400" size={24} />
                <h2 className="text-2xl font-bold tracking-tight">Любимые альбомы</h2>
              </div>
              <Link
                href={`/profile/${userId}/albums`}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                Показать все
              </Link>
            </div>
            <AlbumSwiper hideHeader albums={likedAlbums} />
          </section>
        )}

        {/* Любимые артисты */}
        {likedArtists.length > 0 && (
          <section className="mt-16">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MicVocal className="text-fuchsia-400" size={24} />
                <h2 className="text-2xl font-bold tracking-tight">Любимые артисты</h2>
              </div>
              <Link
                href={`/profile/${userId}/artists`}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                Показать все
              </Link>
            </div>
            <ArtistSwiper hideHeader artists={likedArtists} />
          </section>
        )}
      </div>
    </div>
  )
}