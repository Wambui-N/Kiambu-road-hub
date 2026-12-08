import { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import AdSlot from '@/components/ads/ad-slot'
import ForumSection from '@/components/forum/forum-section'
import PageHero from '@/components/shared/page-hero'
import { HERO_IMAGES } from '@/data/hero-images'
import { filterLiveAdSlots } from '@/lib/ad-slots'
import { breadcrumbJsonLd, buildCanonical } from '@/lib/seo'
import type { AdSlot as AdSlotType, ForumPost } from '@/types/database'

export const metadata: Metadata = {
  title: 'Ask Kiambu Road — Community Q&A',
  description:
    'Ask the Kiambu Road community a question or share advice and local tips. A community discussion space for residents, business owners and visitors along the Kiambu Road corridor.',
  alternates: { canonical: buildCanonical('/ask-kiambu-road') },
  openGraph: {
    title: 'Ask Kiambu Road — Community Q&A',
    description: 'Ask a question or share advice with the Kiambu Road community.',
    url: buildCanonical('/ask-kiambu-road'),
  },
}

async function getData() {
  const supabase = await createClient()

  const [{ data: adSlots }, { data: posts }, { data: { user } }] = await Promise.all([
    filterLiveAdSlots(
      supabase
        .from('ad_slots')
        .select('*, advertiser:businesses(id, name, slug)')
        .or('page.eq.ask-kiambu-road,page.eq.global'),
    ).order('tier').order('position'),
    supabase
      .from('forum_posts')
      .select('*')
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(20),
    supabase.auth.getUser(),
  ])

  return {
    adSlots: (adSlots ?? []) as AdSlotType[],
    posts: (posts ?? []) as ForumPost[],
    isSignedIn: !!user,
  }
}

export default async function AskKiambuRoadPage() {
  const { adSlots, posts, isSignedIn } = await getData()
  const leaderboard = adSlots.find((s) => s.tier === 'primary') ?? null

  const jsonLd = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Ask Kiambu Road', path: '/ask-kiambu-road' },
  ])

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Ad section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <AdSlot slot={leaderboard} tier="primary" className="w-full" />
      </div>

      <PageHero
        size="medium"
        image={HERO_IMAGES.askKiambuRoad}
        label="Community"
        title="Ask Kiambu Road"
        description="Platform for information exchange – ask questions, share advice or useful tips"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-white rounded-2xl border border-border p-6 mb-8">
          <p className="text-foreground leading-relaxed mb-4">
            Ask Kiambu Road is a community platform where residents, visitors, business owners and anyone familiar with
            the area can ask questions, share experiences, and exchange useful information.
          </p>

          <ul className="space-y-1.5 mb-4">
            <li className="text-sm text-muted-foreground"><strong className="text-foreground">Ask</strong> – Have any questions? Put it to the community</li>
            <li className="text-sm text-muted-foreground"><strong className="text-foreground">Discover</strong> – Find recommendations, ideas and local insights.</li>
            <li className="text-sm text-muted-foreground"><strong className="text-foreground">Share</strong> – Have useful information, experience, or advice? Share it.</li>
          </ul>

          <p className="text-xs text-muted-foreground italic leading-relaxed">
            NB: Ask Kiambu Road is a community forum. Information and opinions are provided by users and may not be
            verified. Please be respectful, protect personal information and verify important information independently.
            Use of this service assumes acceptance of the{' '}
            <Link href="/terms" className="text-primary hover:underline not-italic">terms and conditions</Link>.
          </p>
        </div>

        <ForumSection initialPosts={posts} isSignedIn={isSignedIn} />
      </div>
    </div>
  )
}
