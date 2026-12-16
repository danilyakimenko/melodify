import type { Metadata } from 'next';
import { Inter } from "next/font/google"

import "./globals.css"
import { cn } from "@/src/shared/lib/utils";
import { Header } from '@/src/features/Header'
import React from 'react'
import { Providers } from '@/src/app/Providers'
import { PlayerBar } from '@/src/features/PlayerBar'
import { DynamicBackground } from '@/src/features/DynamicBackground'
import { LibrarySidebar } from '@/src/features/LibrarySidebar'

const inter = Inter({subsets:['latin'],variable:'--font-sans'})

export const metadata: Metadata = {
  title: 'Melodify',
  description: 'Современный веб-плеер для прослушивания музыки с динамическим фоном и удобным управлением.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={cn("antialiased", "font-sans", inter.variable)}
    >
      <body className="text-white">
        <Providers>
          <Header />
          <DynamicBackground />
          <div className="relative z-10 flex">
            <LibrarySidebar />
            <main className="flex-1">{children}</main>
          </div>
          <PlayerBar />
        </Providers>
      </body>
    </html>
  )
}
