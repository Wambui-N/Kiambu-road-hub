import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import HotelPhotoCarousel from '@/components/travel/hotel-photo-carousel'
import type { HotelListing, HotelListingImage } from '@/types/database'

type HotelWithImages = HotelListing & { hotel_listing_images: HotelListingImage[] }

async function getHotels(): Promise<HotelWithImages[]> {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('hotel_listings')
      .select('*, hotel_listing_images(*)')
      .eq('status', 'published')
      .order('sort_order', { ascending: true })
    return (data as HotelWithImages[] | null) ?? []
  } catch {
    return []
  }
}

export default async function HotelListingsSection() {
  const hotels = await getHotels()

  const intro = (
    <div className="rounded-2xl p-6 mb-8 bg-white border border-border">
      <p className="font-display text-lg font-bold mb-1">Where to stay along Kiambu Road</p>
      <p className="text-sm text-muted-foreground leading-relaxed">
        Hand-picked hotels and lodges. Browse the listings below and send a reservation enquiry — our team will
        confirm availability and get back to you.
      </p>
    </div>
  )

  if (hotels.length === 0) {
    return intro
  }

  return (
    <>
      {intro}
      <div className="space-y-10">
        {hotels.map((hotel, i) => {
          const images = (hotel.hotel_listing_images ?? [])
            .slice()
            .sort((a, b) => a.sort_order - b.sort_order)
            .map((img) => ({
              src: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/store-media/${img.image_path}`,
              alt: img.alt_text || hotel.name,
            }))
          const imageSide = (
            <div className="rounded-2xl border border-border overflow-hidden bg-white">
              <HotelPhotoCarousel images={images} priority={i === 0} />
            </div>
          )
          const textSide = (
            <div className="flex flex-col justify-center">
              {hotel.location_note && (
                <span className="text-xs font-mono text-muted-foreground mb-2">{hotel.location_note}</span>
              )}
              <h3 className="font-display text-2xl font-bold text-foreground mb-3">{hotel.name}</h3>
              {hotel.description && (
                <p className="text-muted-foreground leading-relaxed mb-4 line-clamp-4">{hotel.description}</p>
              )}
              <div className="flex items-center justify-between mt-auto pt-2">
                {hotel.rate_note && <span className="text-sm font-mono font-semibold text-primary">{hotel.rate_note}</span>}
                <Link
                  href={`/travel/hotels/${hotel.slug}`}
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:underline text-sm"
                >
                  View &amp; Reserve →
                </Link>
              </div>
            </div>
          )
          return (
            <div key={hotel.id} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {i % 2 === 0 ? (
                <>
                  {imageSide}
                  {textSide}
                </>
              ) : (
                <>
                  <div className="lg:order-2">{imageSide}</div>
                  <div className="lg:order-1">{textSide}</div>
                </>
              )}
            </div>
          )
        })}
      </div>
    </>
  )
}
