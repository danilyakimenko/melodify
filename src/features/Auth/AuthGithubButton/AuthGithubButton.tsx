'use client'

import { signIn } from 'next-auth/react'
import { FaGithub } from 'react-icons/fa'

export const AuthGithubButton = () => {
  return (
    <button
      type="button"
      onClick={() => signIn('github', { callbackUrl: '/' })}
      className="mb-6 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
    >
      <FaGithub size={20} />
      GitHub
    </button>
  )
}