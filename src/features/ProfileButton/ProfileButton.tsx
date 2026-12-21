import Link from 'next/link'
import Image from 'next/image'

interface Props {
  profileId: string
  image?: string | null
  title?: string | null
}

export const ProfileButton = ({ profileId, image, title }:Props) => {
  return (
    <Link
      href={`/profile/${profileId}`}
      title={title ?? 'Профиль'}
    >
      <Image
        className="rounded-full hover:bg-white/30 transition-colors"
        src={image ?? '/images/Default_Avatar.png'}
        width={44}
        height={44}
        alt="Аватар профиля"
      />
    </Link>
  )
}