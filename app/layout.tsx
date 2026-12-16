import type { Metadata } from 'next'
import { JetBrains_Mono } from 'next/font/google'
import localFont from 'next/font/local'
import { Suspense } from 'react'
import { Toaster } from '@/components/ui/sonner'
import AttributionTracker from '@/components/analytics/attribution-tracker'
import './globals.css'

const satoshi = localFont({
  src: [
    { path: '../public/fonts/Satoshi-Light.otf', weight: '300', style: 'normal' },
    { path: '../public/fonts/Satoshi-LightItalic.otf', weight: '300', style: 'italic' },
    { path: '../public/fonts/Satoshi-Regular.otf', weight: '400', style: 'normal' },
    { path: '../public/fonts/Satoshi-Italic.otf', weight: '400', style: 'italic' },
    { path: '../public/fonts/Satoshi-Medium.otf', weight: '500', style: 'normal' },
    { path: '../public/fonts/Satoshi-MediumItalic.otf', weight: '500', style: 'italic' },
    { path: '../public/fonts/Satoshi-Bold.otf', weight: '700', style: 'normal' },
    { path: '../public/fonts/Satoshi-BoldItalic.otf', weight: '700', style: 'italic' },
    { path: '../public/fonts/Satoshi-Black.otf', weight: '900', style: 'normal' },
    { path: '../public/fonts/Satoshi-BlackItalic.otf', weight: '900', style: 'italic' },
  ],
  variable: '--font-sans',
  display: 'swap',
})

const brule = localFont({
  src: [
    { path: '../public/fonts/Brule-Light.woff', weight: '300', style: 'normal' },
    { path: '../public/fonts/Brule-Regular.woff', weight: '400', style: 'normal' },
    { path: '../public/fonts/Brule-Text.woff', weight: '450', style: 'normal' },
    { path: '../public/fonts/Brule-Medium.woff', weight: '500', style: 'normal' },
    { path: '../public/fonts/Brule-SemiBold.woff', weight: '600', style: 'normal' },
    { path: '../public/fonts/Brule-Bold.woff', weight: '700', style: 'normal' },
    { path: '../public/fonts/Brule-ExtraBold.woff', weight: '800', style: 'normal' },
  ],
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
      className={`${satoshi.variable} ${brule.variable} ${jetbrainsMono.variable}`}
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
