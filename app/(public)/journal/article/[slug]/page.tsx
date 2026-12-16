import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Script from 'next/script'
import { createClient } from '@/lib/supabase/server'
import { SECTION_COLORS } from '@/data/seed/categories'
import ShareBar from '@/components/share-bar'
import { articleJsonLd } from '@/lib/seo'
import { Calendar, Clock, User, Plane, MessageCircle } from 'lucide-react'
import type { Article } from '@/types/database'
import ArticleContent from '@/components/journal/article-content'
import ArticleCard from '@/components/journal/article-card'
import ReadingProgressBar from '@/components/journal/reading-progress-bar'
import NewsletterForm from '@/components/layout/newsletter-form'

interface Props {
  params: Promise<{ slug: string }>
}

export const revalidate = 3600

async function getArticle(slug: string): Promise<Article | null> {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('articles')
      .select('*, section:journal_sections(id, name, slug, tagline)')
      .eq('slug', slug)
      .eq('status', 'published')
      .single()
    return data
  } catch {
    return null
  }
}

async function getComments(articleId: string) {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('article_comments')
      .select('*')
      .eq('article_id', articleId)
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
    return data ?? []
  } catch {
    return []
  }
}

async function getRelatedArticles(sectionId: string | null, excludeId: string): Promise<Article[]> {
  if (!sectionId) return []
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('articles')
      .select('*, section:journal_sections(id, name, slug, tagline)')
      .eq('section_id', sectionId)
      .eq('status', 'published')
      .neq('id', excludeId)
      .order('published_at', { ascending: false })
      .limit(2)
    return data ?? []
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) return { title: 'Article Not Found' }

  return {
    title: article.seo_title ?? article.title,
    description: article.seo_description ?? article.excerpt ?? '',
    authors: article.author_name ? [{ name: article.author_name }] : undefined,
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.excerpt ?? '',
      images: article.cover_image_path ? [article.cover_image_path] : [],
      publishedTime: article.published_at ?? undefined,
    },
    alternates: { canonical: `https://kiamburoad.com/journal/article/${slug}` },
  }
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) notFound()

  const comments = await getComments(article.id)
  const relatedArticles = await getRelatedArticles(article.section_id, article.id)
  const sectionSlug = article.section?.slug
  const sectionColor = sectionSlug ? (SECTION_COLORS[sectionSlug as keyof typeof SECTION_COLORS] ?? '#1B6B3A') : '#1B6B3A'
  const fallback = 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1600&q=80'
  const imageUrl = article.cover_image_path
    ? article.cover_image_path.startsWith('http')
      ? article.cover_image_path
      : `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/article-media/${article.cover_image_path}`
    : fallback

  const articleUrl = `https://kiamburoad.com/journal/article/${slug}`
  const isTravelSection = sectionSlug === 'home-beyond'

  return (
    <>
      <Script
        id="article-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(article)) }}
      />
      <ShareBar url={articleUrl} title={article.title} variant="popup" />
      <ReadingProgressBar targetId="article-body" />

      <div className="min-h-screen bg-brand-surface">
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
          <article id="article-body" className="max-w-3xl mx-auto">
            {/* Back link */}
            {article.section && (
              <Link
                href={`/journal/${article.section.slug}`}
                className="font-mono text-xs uppercase tracking-wide text-muted-foreground hover:text-primary transition-colors inline-block mb-6"
              >
                ← {article.section.name}
              </Link>
            )}

            {/* Header */}
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-wide text-muted-foreground mb-4">
                {article.section?.name && (
                  <span className="font-semibold" style={{ color: sectionColor }}>
                    {article.section.name}
                  </span>
                )}
                {article.published_at && (
                  <>
                    <span className="text-border">·</span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      {new Date(article.published_at).toLocaleDateString('en-KE', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                  </>
                )}
                {article.read_time_minutes && (
                  <>
                    <span className="text-border">·</span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3" />
                      {article.read_time_minutes} min read
                    </span>
                  </>
                )}
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground leading-tight mb-4">
                {article.title}
              </h1>

              {article.excerpt && (
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  {article.excerpt}
                </p>
              )}

              {article.author_name && (
                <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-muted-foreground">
                  <User className="w-3.5 h-3.5" />
                  {article.author_name}
                </p>
              )}
            </header>

            {/* Social share row - inline */}
            <div className="mb-6">
              <ShareBar url={articleUrl} title={article.title} variant="inline" />
            </div>

            {/* Cover image */}
            <div className="relative h-56 md:h-72 rounded-xl overflow-hidden bg-muted border border-border mb-8">
              <Image
                src={imageUrl}
                alt={article.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 65vw"
              />
            </div>

            {/* Article body */}
            <ArticleContent body={article.body_json} />

            {/* Bottom social share row */}
            <div className="mt-10">
              <ShareBar url={articleUrl} title={article.title} variant="inline" />
            </div>

            {/* Travel inquiry embed for travel sections */}
            {isTravelSection && (
              <div className="mt-8 bg-primary/5 border border-primary/20 rounded-2xl p-6">
                <h3 className="font-display font-bold text-lg mb-2">Planning a trip?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Interested in visiting the destinations mentioned in this article? Our travel team can arrange a personalised trip for you.
                </p>
                <Link
                  href="/travel"
                  className="inline-flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Plane className="w-4 h-4" strokeWidth={1.5} /> Make a Travel Inquiry
                </Link>
              </div>
            )}

            {/* Keep reading */}
            {relatedArticles.length > 0 && (
              <section className="mt-16 pt-10 border-t border-border">
                <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground mb-5">
                  Keep reading
                </p>
                <div className="grid sm:grid-cols-2 gap-6">
                  {relatedArticles.map((related) => (
                    <ArticleCard key={related.id} article={related} sectionColor={sectionColor} />
                  ))}
                </div>
              </section>
            )}

            {/* CTA panel */}
            <div className="mt-12 bg-primary rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-2">
                Enjoying the Magazine?
              </h2>
              <p className="text-white/80 text-sm mb-5 max-w-md">
                Subscribe to get new Kiambu Road Explorer stories, guides and community news straight to your inbox.
              </p>
              <NewsletterForm />
            </div>

            {/* Comments */}
            <div className="mt-12">
              <h2 className="font-display text-xl font-bold mb-6">
                Comments {comments.length > 0 && <span className="text-base text-muted-foreground font-normal">({comments.length})</span>}
              </h2>

              {comments.length === 0 ? (
                <p className="text-muted-foreground text-sm mb-6">No comments yet. Be the first to share your thoughts.</p>
              ) : (
                <div className="space-y-4 mb-8">
                  {comments.map((c) => (
                    <div key={c.id} className="bg-white rounded-xl border border-border p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-sm">{c.commenter_name}</span>
                        <span className="text-xs font-mono text-muted-foreground">
                          {new Date(c.created_at).toLocaleDateString('en-KE', { month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{c.comment}</p>
                    </div>
                  ))}
                </div>
              )}

              <Link
                href={`/journal/article/${slug}/comment`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} /> Leave a comment
              </Link>
            </div>
          </article>
        </div>
      </div>
    </>
  )
}
