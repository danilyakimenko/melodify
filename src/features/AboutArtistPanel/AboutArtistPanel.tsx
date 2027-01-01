import { Globe, TrendingUp, Users } from "lucide-react"
import Image from 'next/image'
import { PlayerTrack } from '@/src/services/player/types'
import Link from 'next/link'

interface Props {
  track: PlayerTrack,
}

export const AboutArtistPanel = ({ track }:Props) => {
  return (
    <div className="w-full rounded-2xl border border-white/10 bg-white/5 p-4">
      <h3 className="mb-3 text-sm font-semibold text-white">Об исполнителе</h3>

      {/* Аватар + имя-ссылка + жанры/страна */}
      <div className="flex items-center gap-3">
        <Link
          href={`/artist/${track.artistId}`}
          className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/10 transition-transform hover:scale-105"
        >
          <Image
            src={track.artist.image ?? '/images/Default_Avatar.png'}
            alt={track.artist.name}
            fill
            className="object-cover"
          />
        </Link>

        <div className="min-w-0">
          <Link
            href={`/artist/${track.artistId}`}
            className="block truncate text-sm font-semibold text-white hover:underline"
          >
            {track.artist.name}
          </Link>

          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-white/50">
            {track.artist.country && (
              <span className="flex items-center gap-1">
                      <Globe size={12} className="text-fuchsia-400" />
                {track.artist.country}
                    </span>
            )}
            {track.artist.country && track.artist.genres?.length > 0 && (
              <span>•</span>
            )}
            {track.artist.genres?.slice(0, 2).map((genre) => (
              <span key={genre}>{genre}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Статистика (если есть) */}
      {(track.artist.monthlyListeners || track.artist.followers) && (
        <div className="mt-3 flex items-center gap-4 text-xs text-white/50">
          {track.artist.monthlyListeners != null && (
            <span className="flex items-center gap-1.5">
                    <TrendingUp size={14} className="text-fuchsia-400" />
              {new Intl.NumberFormat('ru-RU').format(track.artist.monthlyListeners)} слушателей
                  </span>
          )}
          {track.artist.followers != null && (
            <span className="flex items-center gap-1.5">
                    <Users size={14} className="text-violet-400" />
              {new Intl.NumberFormat('ru-RU').format(track.artist.followers)} подписчиков
                  </span>
          )}
        </div>
      )}

      {/* Био (обрезанное) */}
      {track.artist.bio && (
        <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-white/60">
          {track.artist.bio}
        </p>
      )}

      {/* Ссылка «Подробнее» */}
      <Link
        href={`/artist/${track.artistId}`}
        className="mt-3 inline-block text-xs font-medium text-fuchsia-400 hover:text-fuchsia-300 hover:underline"
      >
        Подробнее об исполнителе
      </Link>
    </div>
  )
}