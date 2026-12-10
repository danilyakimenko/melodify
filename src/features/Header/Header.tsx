'use client'

import { Button, buttonVariants } from '@/src/shared/ui/kit/Button'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/src/shared/ui/kit/InputGroup"
import { SearchIcon } from 'lucide-react'
import { signOut, useSession } from 'next-auth/react'
import Link from 'next/link'

export const Header = () => {
  const { data: session } = useSession()
  const profileId = session?.user?.id

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between gap-5 px-4 py-3 md:px-8">

        {/* Логотип с градиентом */}
        <a
          href="/"
          className={buttonVariants({
            variant: 'ghost',
            className: "text-xl font-black tracking-tighter bg-gradient-to-r from-fuchsia-400 to-violet-500 bg-clip-text text-transparent hover:bg-white/10 transition-colors"
          })}
        >
          Melodify
        </a>

        {/* Поиск */}
        <InputGroup className="max-w-[500px] w-full border border-white/10 bg-white/5 focus-within:border-fuchsia-500/50 focus-within:bg-white/10 transition-all">
          <InputGroupInput
            placeholder="Поиск..."
            className="bg-transparent text-sm text-white placeholder:text-white/40 focus-visible:ring-0"
          />
          <InputGroupAddon className="text-white/40">
            <SearchIcon size={18} />
          </InputGroupAddon>
        </InputGroup>

        {/* Кнопки авторизации */}
        <div className="flex items-center gap-3">
          {session ? (<>
            <Button
              className="text-sm font-medium text-white/70 hover:text-white hover:bg-white/30 transition-colors"
              variant="ghost"
              nativeButton={false}
              render={<Link href={`/profile/${profileId}`}></Link>}
            >
              Профиль
            </Button>
            <Button
              className="rounded-full bg-white text-sm font-semibold text-black shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all  hover:bg-fuchsia-400 hover:shadow-[0_0_20px_rgba(232,121,249,0.4)] hover:text-white"
              onClick={() => signOut()}
            >
              Выйти
            </Button></>)
          : (<>
              <Button
                variant="ghost"
                nativeButton={false}
                render={<Link href="/auth/login"></Link>}
                className="text-sm font-medium text-white/70 hover:text-white hover:bg-white/30 transition-colors"
              >
                Войти
              </Button>
              <Button
                className="rounded-full bg-white text-sm font-semibold text-black shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all  hover:bg-fuchsia-400 hover:shadow-[0_0_20px_rgba(232,121,249,0.4)] hover:text-white"
                nativeButton={false}
                render={<Link href="/auth/register"></Link>}
              >
                Зарегистрироваться
              </Button></>)}
        </div>
      </div>
    </header>
  )
}