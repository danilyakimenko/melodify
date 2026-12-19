import { Button } from '@/src/shared/ui/kit/Button'
import Link from 'next/link'

export const RegisterButton = () => {
  return (
    <Button
      className="rounded-full bg-white text-sm font-semibold text-black shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all  hover:bg-fuchsia-400 hover:shadow-[0_0_20px_rgba(232,121,249,0.4)] hover:text-white"
      nativeButton={false}
      render={<Link href="/auth/register"></Link>}
    >
      Зарегистрироваться
    </Button>
  )
}