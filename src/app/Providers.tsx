'use client'

import React from "react"
import { SessionProvider } from "next-auth/react"
import { ThemeProvider } from '@/src/shared/ui/ThemeProvider'


export const Providers = ({ children }: React.PropsWithChildren) => {
  return (
    <>
      <SessionProvider>{children}</SessionProvider>
      <ThemeProvider />
    </>
  )
}
