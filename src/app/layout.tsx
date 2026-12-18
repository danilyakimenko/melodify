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
import { getArtists } from '@/src/services/artists/getArtists'
import { getAlbums } from '@/src/services/albums/getAlbums'
import { PlayerInitializer } from '@/src/features/PlayerInitializer'
import { getTracks } from '@/src/services/tracks/getTracks'
import { NowPlayingSidebar } from '@/src/features/NowPlayingSidebar'

const inter = Inter({subsets:['latin'],variable:'--font-sans'})

export const metadata: Metadata = {
  title: 'Melodify',
  description: 'Современный веб-плеер для прослушивания музыки с динамическим фоном и удобным управлением.',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const tracks = await getTracks()
  const albums = await getAlbums()
  const artists = await getArtists()

  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={cn("antialiased", "font-sans", inter.variable)}
    >
      <body className="text-white">
        <Providers>
          <PlayerInitializer tracks={tracks} />
          <Header />
          <DynamicBackground />
          <NowPlayingSidebar />
          <div className="relative z-10 flex">
            <LibrarySidebar albums={albums} artists={artists} />
            <div className="flex-1">{children}</div>
          </div>
          <PlayerBar />
        </Providers>
      </body>
    </html>
  )
}
