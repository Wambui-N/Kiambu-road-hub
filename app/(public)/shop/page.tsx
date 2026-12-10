import { Metadata } from 'next'
import Link from 'next/link'
import StoreProductsGrid from '@/components/journal/store-products-grid'
import PageHero from '@/components/shared/page-hero'
import { HERO_IMAGES } from '@/data/hero-images'

const SHOP_COLOR = '#1B6B3A'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Shop — Kiambu Road Explorer',
  description: 'Explorer Merchandise — official Kiambu Road Explorer gear, delivered locally.',
  alternates: { canonical: 'https://kiamburoad.com/shop' },
}

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-background">
      <PageHero
        size="medium"
        image={HERO_IMAGES.shop}
        label="Explorer Merchandise"
        title="Shop"
        description="Official Kiambu Road Explorer gear and merchandise — wear the community, carry the story."
      />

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

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10">
        <StoreProductsGrid productType="merchandise" basePath="/shop" sectionColor={SHOP_COLOR} />
      </div>
    </div>
  )
}
