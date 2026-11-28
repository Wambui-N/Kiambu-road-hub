import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans, JetBrains_Mono } from 'next/font/google'
import { Suspense } from 'react'
import { Toaster } from '@/components/ui/sonner'
import AttributionTracker from '@/components/analytics/attribution-tracker'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://kiamburoad.com'),
  title: {
    default: 'Kiambu Road Explorer — Business Directory & Community Magazine',
    template: '%s | Kiambu Road Explorer',
  },
  description:
    'Your complete online business directory and community magazine for Kiambu Road, Nairobi. Discover restaurants, hotels, hospitals, schools, and more.',
  keywords: ['Kiambu Road', 'Nairobi', 'business directory', 'Kenya', 'Ridgeways', 'Thindigua', 'Runda'],
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: 'https://kiamburoad.com',
    siteName: 'Kiambu Road Explorer',
    title: 'Kiambu Road Explorer — Business Directory & Community Magazine',
    description: 'Discover local businesses, services and lifestyle content along Kiambu Road.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kiambu Road Explorer',
    description: 'Your complete business directory for Kiambu Road, Nairobi.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${playfairDisplay.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans antialiased" suppressHydrationWarning>
        {children}
        <Toaster richColors position="top-right" />
        <Suspense fallback={null}>
          <AttributionTracker />
        </Suspense>
      </body>
    </html>
  )
}
