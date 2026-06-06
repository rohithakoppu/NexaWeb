import type { Metadata } from 'next'
import { Playfair_Display, Cormorant_Garamond, Inter } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'NEXAWEB PERFUME — Luxury Fragrances',
    template: '%s | NEXAWEB PERFUME',
  },
  description:
    'Luxury fragrances crafted with the finest ingredients to evoke elegance, confidence, and unforgettable memories.',
  keywords: ['luxury perfume', 'fragrances', 'eau de parfum', 'nexaweb'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'NEXAWEB PERFUME',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-cream min-h-[100dvh] font-inter antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#2C2C2C',
              color: '#F5F1ED',
              fontFamily: 'var(--font-inter)',
              fontSize: '13px',
              letterSpacing: '0.02em',
              borderRadius: '0',
              padding: '14px 20px',
            },
          }}
        />
      </body>
    </html>
  )
}
