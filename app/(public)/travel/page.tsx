import Link from 'next/link'
import {
  Tent, Mountain, PawPrint, Hotel, Waves, Globe, Heart, Backpack,
} from 'lucide-react'
import PageHero from '@/components/shared/page-hero'
import { HERO_IMAGES } from '@/data/hero-images'
import HotelListingsSection from '@/components/travel/hotel-listings-section'
import TravelInquiryForm from '@/components/travel/travel-inquiry-form'

export const revalidate = 3600

const TRAVEL_TYPES = [
  { label: 'Camping', value: 'camping', icon: Tent },
  { label: 'Hiking', value: 'hiking', icon: Mountain },
  { label: 'Safari', value: 'safari', icon: PawPrint },
  { label: 'Hotel Bookings', value: 'hotel-bookings', icon: Hotel },
  { label: 'Beach & Coast', value: 'beach-coast', icon: Waves },
  { label: 'Africa Touring', value: 'africa-touring', icon: Globe },
  { label: 'Honeymoon', value: 'honeymoon', icon: Heart },
  { label: 'Budget Travel', value: 'budget-travel', icon: Backpack },
]

export default function TravelPage() {
  return (
    <div className="min-h-screen bg-background">
      <PageHero
        size="large"
        image={HERO_IMAGES.travel}
        label="Travel & Adventure"
        title="Going Places with Us..."
        description="Contact us for all your tours, safaris and hotel reservations"
      >
        <div className="flex flex-wrap gap-2">
          {TRAVEL_TYPES.map((t) => (
            <span
              key={t.value}
              className="flex items-center gap-1.5 text-xs font-mono font-semibold bg-black/50 backdrop-blur-sm border border-white/25 text-white px-3 py-1.5 rounded-md hover:bg-black/65 transition-colors cursor-default shadow-sm"
            >
              <t.icon className="w-3.5 h-3.5" strokeWidth={1.5} />
              {t.label}
            </span>
          ))}
        </div>
      </PageHero>

      {/* Banner ad slot */}
      <div className="bg-muted border-b border-border py-4">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="h-24 bg-card border-2 border-dashed border-border rounded-lg flex items-center justify-center text-sm text-muted-foreground">
            <Link href="/advertise" className="hover:text-primary transition-colors">
              Banner Ad Slot — <strong>Contact us to advertise here</strong>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14">
        <HotelListingsSection />
      </div>

      <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-10 pb-14">
        <TravelInquiryForm />
      </div>
    </div>
  )
}
