'use client'

import React from "react"
import { SessionProvider } from "next-auth/react"
import { LrcLibProvider } from "@lrclib-api/react"

export const Providers = ({ children }: React.PropsWithChildren) => {
  return (
    <SessionProvider>
      <LrcLibProvider
        timeoutMs={10_000}
        clientName="Melodify v1.0.0 (https://your-site.com)"
      >
        {children}
      </LrcLibProvider>
    </SessionProvider>
  )
}