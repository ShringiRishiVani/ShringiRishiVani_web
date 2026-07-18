import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Mukta, Tiro_Devanagari_Hindi } from 'next/font/google'
import { LanguageProvider } from '@/lib/i18n'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const mukta = Mukta({
  subsets: ['latin', 'devanagari'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-mukta',
  display: 'swap',
})

const tiro = Tiro_Devanagari_Hindi({
  subsets: ['latin', 'devanagari'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-tiro',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'श्रृंगी ऋषि वाणी | Shringi Rishi Vani',
  description:
    'पूज्यपाद गुरुदेव ब्रह्मर्षि कृष्ण दत्त जी महाराज की दिव्य वाणी, प्रवचन, पुस्तकें एवं सत्संग। The divine teachings, discourses, and satsang of Brahmarshi Krishna Dutt Ji Maharaj.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#c8791f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="hi" className={`bg-background ${mukta.variable} ${tiro.variable}`}>
      <body className="antialiased font-sans min-h-screen flex flex-col">
        <LanguageProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
