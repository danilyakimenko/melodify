'use client'

import React from "react"
import { SessionProvider } from "next-auth/react"
import { LrcLibProvider } from "@lrclib-api/react"
import { ThemeProvider } from '@/src/shared/ui/ThemeProvider'

export const Providers = ({ children }: React.PropsWithChildren) => {
  return (
    <SessionProvider>
      <LrcLibProvider
        timeoutMs={10_000}
        clientName="Melodify v1.0.0 (https://your-site.com)"
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </LrcLibProvider>
    </SessionProvider>
  )
}