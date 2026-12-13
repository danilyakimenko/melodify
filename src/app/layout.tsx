import type { Metadata } from 'next';
import { Inter } from "next/font/google"

import "./globals.css"
import { cn } from "@/src/shared/lib/utils";
import { Header } from '@/src/features/Header'
import React from 'react'
import { Providers } from '@/src/app/Providers'
import { PlayerBar } from '@/src/features/PlayerBar'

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
      <body className="bg-[#0a0a0a] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-fuchsia-900/20 via-[#0a0a0a] to-[#0a0a0a] text-white">
        <Providers>
          <Header />
          {children}
          <PlayerBar />
        </Providers>
      </body>
    </html>
  )
}
