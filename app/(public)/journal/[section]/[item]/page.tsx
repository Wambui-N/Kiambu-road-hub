import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { JOURNAL_SECTIONS, SECTION_COLORS } from '@/data/seed/categories'
import AgencyServiceDetail from '@/components/journal/agency-service-detail'
import RetreatPackageDetail from '@/components/journal/retreat-package-detail'
import CommunityProgrammeDetail from '@/components/journal/community-programme-detail'
import StoreProductDetail from '@/components/journal/store-product-detail'
import BookDetail from '@/components/journal/book-detail'
import PageHero from '@/components/shared/page-hero'
import type { AgencyService, RetreatPackage, CommunityProgramme, StoreProduct } from '@/types/database'

export const revalidate = 3600

interface Props {
  params: Promise<{ section: string; item: string }>
}

async function getItem(sectionSlug: string, itemSlug: string) {
  const supabase = await createClient()

  switch (sectionSlug) {
    case 'business-agency': {
      const { data } = await supabase.from('agency_services').select('*').eq('slug', itemSlug).eq('status', 'published').single()
      return data ? { kind: 'agency_service' as const, data: data as AgencyService } : null
    }
    case 'home-beyond': {
      const { data } = await supabase.from('retreat_packages').select('*').eq('slug', itemSlug).eq('status', 'published').single()
      return data ? { kind: 'retreat_package' as const, data: data as RetreatPackage } : null
    }
    case 'community-projects': {
      const { data } = await supabase.from('community_programmes').select('*').eq('slug', itemSlug).eq('status', 'published').single()
      return data ? { kind: 'community_programme' as const, data: data as CommunityProgramme } : null
    }
    case 'explorer-publications': {
      const { data } = await supabase.from('store_products').select('*').eq('slug', itemSlug).eq('status', 'published').single()
      return data ? { kind: 'store_product' as const, data: data as StoreProduct } : null
    }
    default:
      return null
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section: sectionSlug, item: itemSlug } = await params
  const result = await getItem(sectionSlug, itemSlug)
  if (!result) return { title: 'Not Found' }
  return {
    title: result.data.name,
    description: result.data.description ?? undefined,
    alternates: { canonical: `https://kiamburoad.com/journal/${sectionSlug}/${itemSlug}` },
  }
}

export default async function JournalItemPage({ params }: Props) {
  const { section: sectionSlug, item: itemSlug } = await params
  const section = JOURNAL_SECTIONS.find((s) => s.slug === sectionSlug)
  if (!section) notFound()

  const result = await getItem(sectionSlug, itemSlug)
  if (!result) notFound()

  const sectionColor = SECTION_COLORS[sectionSlug as keyof typeof SECTION_COLORS] ?? '#1B6B3A'

  return (
    <div className="min-h-screen bg-brand-surface">
      <PageHero
        size="compact"
        title={result.data.name}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Magazine', href: '/journal' },
          { label: section.name, href: `/journal/${sectionSlug}` },
        ]}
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
        {result.kind === 'agency_service' && <AgencyServiceDetail service={result.data} sectionColor={sectionColor} />}
        {result.kind === 'retreat_package' && <RetreatPackageDetail pkg={result.data} sectionColor={sectionColor} />}
        {result.kind === 'community_programme' && <CommunityProgrammeDetail programme={result.data} sectionColor={sectionColor} />}
        {result.kind === 'store_product' && (
          result.data.product_type === 'ebook'
            ? <BookDetail product={result.data} sectionColor={sectionColor} />
            : <StoreProductDetail product={result.data} sectionColor={sectionColor} />
        )}
      </div>
    </div>
  )
}
