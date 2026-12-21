import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { cn } from '@/src/shared/lib/utils'
import React from 'react'
import { Providers } from '@/src/app/Providers'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'Melodify',
  description:
    'Современный веб-плеер для прослушивания музыки с динамическим фоном и удобным управлением.',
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
      className={cn('antialiased', 'font-sans', inter.variable)}
    >
      <body className="text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}