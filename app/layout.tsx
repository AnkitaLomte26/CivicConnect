import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { SessionProvider } from '@/lib/session'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'CivicConnect — Participative Democracy Network',
  description:
    'An AI-powered multilingual consultation platform that lets citizens shape local government decisions across web, voice, SMS and IVR. A Cisco-powered civic technology proof of concept.',
  generator: 'v0.app',
  keywords: [
    'participative democracy',
    'citizen consultation',
    'gram panchayat',
    'ward sabha',
    'e-governance',
    'Cisco CSR',
  ],
}

export const viewport: Viewport = {
  themeColor: '#2b4a9e',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} bg-background`}>
      <body className="font-sans antialiased">
        <SessionProvider>{children}</SessionProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
