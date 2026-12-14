import { getTempleCount } from '@/lib/siteStats.server'
import type { Metadata } from 'next'
import { Cormorant_Garamond, Outfit, Noto_Sans_Devanagari, Noto_Serif_Devanagari } from 'next/font/google'
import { getLang } from '@/lib/i18n/server'
import { LangProvider } from '@/lib/i18n/client'
import { SessionProvider } from './providers'
import { Toaster } from 'react-hot-toast'
import './globals.css'
import SplashScreen from '@/components/SplashScreen'
import PWAInstaller from '@/components/PWAInstaller'
import DynaimersCredit from '@/components/DynaimersCredit'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
})

// Devanagari faces for Hindi; the Latin fonts have no Devanagari, so the browser falls back to these per letter.
const devaSans = Noto_Sans_Devanagari({ subsets: ['devanagari'], weight: ['400', '500', '600', '700'], variable: '--font-deva', display: 'swap' })
const devaSerif = Noto_Serif_Devanagari({ subsets: ['devanagari'], weight: ['500', '600', '700'], variable: '--font-deva-serif', display: 'swap' })

export async function generateMetadata(): Promise<Metadata> {
  const n = await getTempleCount()
  return {
  metadataBase: new URL('https://divyadarshanam.org'),
  title: {
    default: 'DivyaDarshanam — India\'s Temple Explorer',
    template: '%s | DivyaDarshanam',
  },
  description: `Discover ${n}+ sacred temples across India. Plan your yatra with AI, track savings, log pilgrimages. Your complete pilgrimage companion.`,
  keywords: ['temples india', 'yatra planner', 'pilgrimage guide', 'hindu temples', 'temple darshan', 'divyadarshanam'],
  authors: [{ name: 'DivyaDarshanam' }],
  creator: 'DivyaDarshanam',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://divyadarshanam.org',
    siteName: 'DivyaDarshanam',
    title: 'DivyaDarshanam — India\'s Temple Explorer',
    description: `Discover ${n}+ sacred temples. Plan your yatra with AI.`,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DivyaDarshanam',
    description: 'India\'s Temple Explorer & Yatra Planner',
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = getLang()
  return (
    <html lang={lang} className={`${cormorant.variable} ${outfit.variable} ${devaSans.variable} ${devaSerif.variable}`}>
      <body className="bg-ivory-100 text-gray-900 antialiased">
        <SessionProvider>
         <LangProvider lang={lang}>
          {children}
          <DynaimersCredit />
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                borderRadius: '6px',
              },
              success: { iconTheme: { primary: '#3D0808', secondary: '#FAF7F2' } },
            }}
          />
          <PWAInstaller />
          <SplashScreen />
         </LangProvider>
        </SessionProvider>
      </body>
    </html>
  )
}


