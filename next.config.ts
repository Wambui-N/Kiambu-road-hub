import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/directory/health-wellness',
        destination: '/directory/medical-services',
        permanent: true,
      },
      {
        source: '/directory/health-wellness/:path*',
        destination: '/directory/medical-services/:path*',
        permanent: true,
      },
      {
        source: '/dear-doctor',
        destination: '/journal',
        permanent: true,
      },
      {
        source: '/dear-doctor/:path*',
        destination: '/journal',
        permanent: true,
      },
      {
        source: '/directory/property-construction',
        destination: '/directory/building-construction',
        permanent: true,
      },
      {
        source: '/directory/property-construction/:path*',
        destination: '/directory/building-construction/:path*',
        permanent: true,
      },
      {
        source: '/books-and-guides',
        destination: '/journal/explorer-publications',
        permanent: true,
      },
      {
        source: '/books-and-guides/:path*',
        destination: '/journal/explorer-publications',
        permanent: true,
      },
      {
        source: '/journal/opinion',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/journal/opinion/:path*',
        destination: '/shop/:path*',
        permanent: true,
      },
      {
        source: '/journal/destination-beyond',
        destination: '/journal/home-away',
        permanent: true,
      },
      {
        source: '/journal/home-beyond',
        destination: '/journal/home-away',
        permanent: true,
      },
      {
        source: '/journal/home-beyond/:path*',
        destination: '/journal/home-away/:path*',
        permanent: true,
      },
      {
        source: '/journal/this-n-that',
        destination: '/journal/lifestyle-blog',
        permanent: true,
      },
      {
        source: '/journal/this-n-that/:path*',
        destination: '/journal/lifestyle-blog/:path*',
        permanent: true,
      },
      {
        source: '/journal/e-books',
        destination: '/journal/explorer-publications',
        permanent: true,
      },
      {
        source: '/journal/e-books/:path*',
        destination: '/journal/explorer-publications/:path*',
        permanent: true,
      },
      {
        source: '/journal/nature-trivia',
        destination: '/journal/sponsored-features',
        permanent: true,
      },
      {
        source: '/journal/nature-trivia/:path*',
        destination: '/journal/sponsored-features/:path*',
        permanent: true,
      },
      {
        source: '/journal/business-notes',
        destination: '/journal/business-agency',
        permanent: true,
      },
      {
        source: '/journal/business-notes/:path*',
        destination: '/journal/business-agency/:path*',
        permanent: true,
      },
      {
        source: '/journal/business-opportunities',
        destination: '/journal/community-projects',
        permanent: true,
      },
      {
        source: '/journal/business-opportunities/:path*',
        destination: '/journal/community-projects/:path*',
        permanent: true,
      },
      {
        source: '/journal/newswatch',
        destination: '/journal/news',
        permanent: true,
      },
      {
        source: '/journal/newswatch/:path*',
        destination: '/journal/news/:path*',
        permanent: true,
      },
      {
        source: '/journal/destination-review',
        destination: '/journal/home-away',
        permanent: true,
      },
      {
        source: '/journal/kiambu-here-n-there',
        destination: '/journal/home-away',
        permanent: true,
      },
      {
        source: '/journal/kiambu-here-n-there/:path*',
        destination: '/journal/home-away/:path*',
        permanent: true,
      },
      {
        source: '/journal/inspiration',
        destination: '/journal/reflections',
        permanent: true,
      },
      {
        source: '/journal/inspiration/:path*',
        destination: '/journal/reflections/:path*',
        permanent: true,
      },
    ]
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'streetviewpixels-pa.googleapis.com',
      },
    ],
  },
}

export default nextConfig
