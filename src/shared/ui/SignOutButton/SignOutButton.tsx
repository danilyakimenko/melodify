'use client'

import { signOut } from 'next-auth/react'
import { LogOut } from 'lucide-react'

export const SignOutButton = () => {
  return (
    <button
      className="flex h-10 items-center justify-center gap-2 rounded-full border border-white/10 bg-transparent px-4 text-sm font-semibold text-red-400 transition-all hover:border-red-500/30 hover:bg-red-500/10"
      onClick={() => signOut({ callbackUrl: '/' })}
    >
      <LogOut size={16} />
      Выйти
    </button>
  )
}