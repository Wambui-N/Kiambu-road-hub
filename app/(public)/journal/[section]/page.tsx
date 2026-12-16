import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { JOURNAL_SECTIONS, SECTION_COLORS, JOURNAL_SECTION_INTROS } from '@/data/seed/categories'
import { Megaphone, PenLine } from 'lucide-react'
import type { Article } from '@/types/database'
import AgencyServicesGrid from '@/components/journal/agency-services-grid'
import RetreatPackagesGrid from '@/components/journal/retreat-packages-grid'
import CommunityProgrammesGrid from '@/components/journal/community-programmes-grid'
import StoreProductsGrid from '@/components/journal/store-products-grid'
import BookListings from '@/components/journal/book-listings'
import ArticleCard from '@/components/journal/article-card'
import PageHero from '@/components/shared/page-hero'
import { MAGAZINE_SECTION_IMAGES } from '@/data/hero-images'

// Slugs that render a dedicated feature template instead of the generic
// article grid below. Everything else (including the restored Dear Doctor,
// which is a plain section with no articles yet) falls through unchanged.
const FUNCTIONAL_SLUGS = new Set([
  'business-agency',
  'home-beyond',
  'community-projects',
  'explorer-publications',
])

export const revalidate = 3600

interface Props {
  params: Promise<{ section: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section: sectionSlug } = await params
  const section = JOURNAL_SECTIONS.find((s) => s.slug === sectionSlug)
  if (!section) return { title: 'Section Not Found' }
  return {
    title: section.name,
    description: `${section.tagline} — Magazine articles from Kiambu Road Explorer`,
    alternates: { canonical: `https://kiamburoad.com/journal/${sectionSlug}` },
  }
}

async function getSectionArticles(sectionSlug: string): Promise<Article[]> {
  try {
    const supabase = await createClient()
    const { data: section } = await supabase
      .from('journal_sections')
      .select('id')
      .eq('slug', sectionSlug)
      .single()

    if (!section) return []

    const { data } = await supabase
      .from('articles')
      .select('*, section:journal_sections(id, name, slug, tagline)')
      .eq('section_id', section.id)
      .eq('status', 'published')
      .order('published_at', { ascending: false })
      .limit(24)

    return data ?? []
  } catch {
    return []
  }
}


export default async function JournalSectionPage({ params }: Props) {
  const { section: sectionSlug } = await params
  const section = JOURNAL_SECTIONS.find((s) => s.slug === sectionSlug)
  if (!section) notFound()

  const isFunctional = FUNCTIONAL_SLUGS.has(sectionSlug)
  const articles = await getSectionArticles(sectionSlug)
  const sectionColor = SECTION_COLORS[sectionSlug as keyof typeof SECTION_COLORS] ?? '#1B6B3A'

  return (
    <div className="min-h-screen bg-brand-surface">
      <PageHero
        size="medium"
        image={MAGAZINE_SECTION_IMAGES[sectionSlug] ?? null}
        label="Magazine"
        title={section.name}
        description={section.tagline}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Magazine', href: '/journal' }]}
      >
        {JOURNAL_SECTION_INTROS[sectionSlug as keyof typeof JOURNAL_SECTION_INTROS] && (
          <div className="bg-black/40 backdrop-blur-sm border border-white/20 rounded-xl p-4 sm:p-5 max-w-xl">
            <p className="text-white/90 text-sm leading-relaxed">
              {JOURNAL_SECTION_INTROS[sectionSlug as keyof typeof JOURNAL_SECTION_INTROS]}
            </p>
            <p className="font-display font-semibold text-white mt-2">Happy reading, always!</p>
          </div>
        )}
      </PageHero>

      {/* Large banner ad slot */}
      <div className="bg-muted border-b border-border py-4">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="h-24 bg-white border-2 border-dashed border-border rounded-xl flex items-center justify-center text-sm text-muted-foreground">
            <Link href="/advertise" className="hover:text-primary transition-colors flex items-center justify-center gap-2">
              <Megaphone className="w-4 h-4" strokeWidth={1.5} />
              Banner Ad Slot — <strong>Contact us to advertise here</strong>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10">
        <div>
            {sectionSlug === 'business-agency' ? (
              <AgencyServicesGrid sectionColor={sectionColor} />
            ) : sectionSlug === 'home-beyond' ? (
              <RetreatPackagesGrid sectionColor={sectionColor} />
            ) : sectionSlug === 'community-projects' ? (
              <CommunityProgrammesGrid sectionColor={sectionColor} />
            ) : sectionSlug === 'explorer-publications' ? (
              <>
                <div className="rounded-2xl p-6 mb-8 bg-white border border-border">
                  <h2 className="font-display text-xl font-bold mb-2">Practical ideas. Useful knowledge. Local perspectives.</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    Explorer Publications publishes practical, accessible materials for entrepreneurs, businesses, professionals,
                    residents and anyone seeking useful knowledge and fresh local insight. We produce concise e-books, how-to guides,
                    business guides, research reports, surveys and special publications on entrepreneurship, customer service,
                    business opportunities, local markets, property, hospitality, lifestyle and community issues.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Books & Guides', 'Research & Reports', 'Explorer Guides'].map((type) => (
                      <span key={type} className="text-xs font-mono font-semibold px-3 py-1 rounded-full" style={{ backgroundColor: sectionColor + '15', color: sectionColor }}>
                        {type}
                      </span>
                    ))}
                  </div>
                </div>
                <BookListings sectionColor={sectionColor} />
              </>
            ) : articles.length === 0 ? (
              <div className="text-center py-20">
                <PenLine className="w-14 h-14 text-primary mx-auto mb-5" strokeWidth={1.5} />
                <h2 className="font-display text-2xl font-semibold mb-3">Articles coming soon</h2>
                <p className="text-muted-foreground text-sm max-w-md mx-auto mb-8">
                  We are preparing content for <strong>{section.name}</strong>. Check back shortly.
                </p>
                <Link
                  href="/journal"
                  className="inline-flex items-center bg-primary text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  ← All Sections
                </Link>
              </div>
            ) : (
              <>
                <p className="text-xs font-mono text-muted-foreground mb-6">
                  {articles.length} article{articles.length !== 1 ? 's' : ''} in this section
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {articles.map((article) => (
                    <ArticleCard key={article.id} article={article} sectionColor={sectionColor} />
                  ))}
                </div>
              </>
            )}

            {isFunctional && articles.length > 0 && (
              <div className="mt-12 pt-10 border-t border-border">
                <h2 className="font-display text-xl font-bold text-foreground mb-6">Also in {section.name}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {articles.map((article) => (
                    <ArticleCard key={article.id} article={article} sectionColor={sectionColor} />
                  ))}
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  )
}
