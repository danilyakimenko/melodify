import Link from 'next/link'
import { cn } from '@/src/shared/lib/utils'

interface Props {
  text: string
  linkText: string
  href: string
  className?: string
}

export const AuthSwitchLink = ({ text, linkText, href, className }: Props) => {
  return (
    <p className={cn('text-center text-sm text-white/60', className)}>
      {text}{' '}
      <Link
        href={href}
        className="font-medium text-fuchsia-400 hover:text-fuchsia-300 hover:underline"
      >
        {linkText}
      </Link>
    </p>
  )
}