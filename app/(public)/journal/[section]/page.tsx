import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'
import { JOURNAL_SECTIONS, SECTION_COLORS } from '@/data/seed/categories'
import { Calendar, Clock, MessageCircle, Share2, Megaphone, PenLine } from 'lucide-react'
import type { Article } from '@/types/database'
import AgencyServicesGrid from '@/components/journal/agency-services-grid'
import RetreatPackagesGrid from '@/components/journal/retreat-packages-grid'
import CommunityProgrammesGrid from '@/components/journal/community-programmes-grid'
import StoreProductsGrid from '@/components/journal/store-products-grid'
import BookListings from '@/components/journal/book-listings'
import PageHero from '@/components/shared/page-hero'
import { MAGAZINE_SECTION_IMAGES } from '@/data/hero-images'

// Slugs that render a dedicated feature template instead of the generic
// article grid below. Everything else (including the restored Dear Doctor,
// which is a plain section with no articles yet) falls through unchanged.
const FUNCTIONAL_SLUGS = new Set([
  'business-notes',
  'home-beyond',
  'business-opportunities',
  'e-books',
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

function ArticleCard({ article, sectionColor }: { article: Article; sectionColor: string }) {
  const fallback = 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80'
  const imageUrl = article.cover_image_path
    ? article.cover_image_path.startsWith('http')
      ? article.cover_image_path
      : `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/article-media/${article.cover_image_path}`
    : fallback

  return (
    <Link href={`/journal/article/${article.slug}`} className="group bg-white rounded-2xl border border-border overflow-hidden hover:border-primary hover:shadow-md transition-all flex flex-col">
      <div className="relative h-48 overflow-hidden bg-muted shrink-0">
        <Image
          src={imageUrl}
          alt={article.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3">
          <span
            className="text-[10px] font-mono font-bold text-white px-2.5 py-1 rounded-full"
            style={{ backgroundColor: sectionColor }}
          >
            {article.section?.name}
          </span>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors leading-snug mb-2 line-clamp-2">
          {article.title}
        </h3>
        {article.excerpt && (
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-3">
            {article.excerpt}
          </p>
        )}
        <div className="flex items-center justify-between mt-auto pt-2">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            {article.published_at && (
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {new Date(article.published_at).toLocaleDateString('en-KE', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            )}
            {article.read_time_minutes && (
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {article.read_time_minutes} min
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MessageCircle className="w-3 h-3" />
            <Share2 className="w-3 h-3" />
          </div>
        </div>
      </div>
    </Link>
  )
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
      {sectionSlug === 'health-digest' ? (
        <section className="py-14" style={{ backgroundColor: sectionColor }}>
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <nav className="flex items-center gap-1.5 font-mono text-xs text-white/70 mb-4">
              <Link href="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <Link href="/journal" className="hover:text-white">Magazine</Link>
            </nav>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-2">{section.name}</h1>
            <p className="text-white/85 text-lg mb-6">Wellness stories and articles from the experts</p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-mono text-white/80">
              {['Nutrition', 'Fitness', 'Lifestyle Diseases', 'Fertility', 'Ageing'].map((topic, i, arr) => (
                <span key={topic} className="flex items-center gap-2">
                  {topic}
                  {i < arr.length - 1 && <span className="text-white/40 tracking-widest">········</span>}
                </span>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <PageHero
          size="medium"
          image={MAGAZINE_SECTION_IMAGES[sectionSlug] ?? null}
          label="Magazine"
          title={section.name}
          description={section.tagline}
          breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Magazine', href: '/journal' }]}
        />
      )}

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
            {sectionSlug === 'this-n-that' && (
              <div className="rounded-2xl p-6 mb-8 bg-white border border-border">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Kiambu Road Explorer exists to make life better for our readers. The lifestyle blog brings you carefully
                  curated articles to enrich your personal and social life. Share them with friends and family, and always
                  give us feedback on how to serve you better.
                </p>
                <p className="font-display font-semibold mt-3">Happy reading, always!</p>
              </div>
            )}
            {sectionSlug === 'business-notes' ? (
              <AgencyServicesGrid sectionColor={sectionColor} />
            ) : sectionSlug === 'home-beyond' ? (
              <RetreatPackagesGrid sectionColor={sectionColor} />
            ) : sectionSlug === 'business-opportunities' ? (
              <CommunityProgrammesGrid sectionColor={sectionColor} />
            ) : sectionSlug === 'e-books' ? (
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
