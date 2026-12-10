import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import HotelListingDetail from '@/components/travel/hotel-listing-detail'
import type { HotelListing, HotelListingImage } from '@/types/database'

export const revalidate = 3600

interface Props {
  params: Promise<{ slug: string }>
}

async function getHotel(slug: string): Promise<{ hotel: HotelListing; images: HotelListingImage[] } | null> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('hotel_listings')
    .select('*, hotel_listing_images(*)')
    .eq('slug', slug)
    .eq('status', 'published')
    .single()
  if (!data) return null
  const { hotel_listing_images, ...hotel } = data as HotelListing & { hotel_listing_images: HotelListingImage[] }
  return { hotel, images: hotel_listing_images ?? [] }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const result = await getHotel(slug)
  if (!result) return { title: 'Not Found' }
  return {
    title: `${result.hotel.name} — Travel & Adventure`,
    description: result.hotel.description ?? undefined,
    alternates: { canonical: `https://kiamburoad.com/travel/hotels/${slug}` },
  }
}

export default async function HotelListingPage({ params }: Props) {
  const { slug } = await params
  const result = await getHotel(slug)
  if (!result) notFound()

  return (
    <div className="min-h-screen bg-brand-surface">
      <div className="py-8 bg-primary/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <nav className="text-xs text-muted-foreground flex items-center gap-1.5 font-mono">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/travel" className="hover:text-foreground">Travel &amp; Adventure</Link>
            <span>/</span>
            <span className="text-foreground">{result.hotel.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 py-10">
        <HotelListingDetail hotel={result.hotel} images={result.images} />
      </div>
    </div>
  )
}
