import React from "react"
import type { Metadata } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import './globals.css'
import { SkemaOverlay } from "@/components/skema-overlay"

const sans = Inter({ subsets: ['latin'], variable: '--font-sans' })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata: Metadata = {
  title: 'Skema',
  description: 'art == design == code',
  icons: {
    icon: '/skema-icon.png',
  },
  openGraph: {
    title: 'Skema',
    description: 'art == design == code',
    images: ['/skema-dark.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Skema',
    description: 'art == design == code',
    images: ['/skema-dark.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('theme');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
        <SkemaOverlay />
      </body>
    </html>
  )
}
