import { Button } from '@/src/shared/ui/kit/Button'
import Link from 'next/link'

export const LoginButton = () => {
  return (
    <Button
      variant="ghost"
      nativeButton={false}
      render={<Link href="/auth/login"></Link>}
      className="text-sm font-medium text-white/70 hover:text-white hover:bg-white/30 transition-colors"
    >
      Войти
    </Button>
  )
}