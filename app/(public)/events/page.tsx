import { Metadata } from 'next'
import Link from 'next/link'
import EventsList from '@/components/events/events-list'
import PageHero from '@/components/shared/page-hero'
import { HERO_IMAGES } from '@/data/hero-images'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Events & Expos — Kiambu Road Explorer',
  description: 'Upcoming events, expos, markets and gatherings happening along the Kiambu Road corridor.',
  alternates: { canonical: 'https://kiamburoad.com/events' },
}

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-background">
      <PageHero
        size="medium"
        image={HERO_IMAGES.events}
        label="Bringing Our Community Together"
        title="Events & Expos"
        description="Kiambu Road Explorer believes that good businesses and a strong community need opportunities to meet, connect and grow together. We support, sponsor and facilitate events, expos and other initiatives that showcase local enterprise, create opportunities and bring the Kiambu Road community together."
      >
        <Link href="/partner-with-us" className="text-foreground font-semibold underline underline-offset-4 hover:text-primary transition-colors text-sm">
          Welcome to partner with us →
        </Link>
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

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10">
        <h2 className="font-display text-xl font-medium mb-6">Upcoming Events</h2>
        <EventsList />
      </div>
    </div>
  )
}
