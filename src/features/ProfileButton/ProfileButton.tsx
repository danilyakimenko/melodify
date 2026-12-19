import Link from 'next/link'
import { Button } from '@/src/shared/ui/kit/Button'

interface Props {
  profileId: string
}

export const ProfileButton = ({ profileId }:Props) => {
  return (
    <Button
      className="text-sm font-medium text-white/70 hover:text-white hover:bg-white/30 transition-colors"
      variant="ghost"
      nativeButton={false}
      render={<Link href={`/profile/${profileId}`}></Link>}
    >
      Профиль
    </Button>
  )
}