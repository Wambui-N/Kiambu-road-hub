import Link from 'next/link'
import { BookOpen } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import BookCover from '@/components/journal/book-cover'
import AddToCartButton from '@/components/journal/add-to-cart-button'
import type { StoreProduct } from '@/types/database'

async function getBooks(): Promise<StoreProduct[]> {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('store_products')
      .select('*')
      .eq('status', 'published')
      .eq('product_type', 'ebook')
      .order('sort_order', { ascending: true })
    return data ?? []
  } catch {
    return []
  }
}

export default async function BookListings({ sectionColor }: { sectionColor: string }) {
  const books = await getBooks()

  if (books.length === 0) {
    return (
      <div className="text-center py-20">
        <BookOpen className="w-14 h-14 text-primary mx-auto mb-5" strokeWidth={1.5} />
        <h2 className="font-display text-2xl font-semibold mb-3">Publications coming soon</h2>
        <p className="text-muted-foreground text-sm max-w-md mx-auto">
          Our ebook catalog is coming together. Check back shortly.
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <p className="text-xs font-mono text-muted-foreground">
          {books.length} publication{books.length !== 1 ? 's' : ''} available
        </p>
        <Link href="/cart" className="text-xs font-mono font-semibold hover:underline" style={{ color: sectionColor }}>
          View Cart →
        </Link>
      </div>

      <div className="space-y-6">
        {books.map((book) => {
          const imageUrl = book.image_path
            ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/store-media/${book.image_path}`
            : null
          const metaParts = [book.format, book.page_count ? `${book.page_count} pages` : null].filter(Boolean)

          return (
            <div
              key={book.id}
              className="group bg-white rounded-2xl border border-border p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-[240px_1fr] gap-8 items-start hover:border-primary/40 transition-colors"
            >
              <BookCover imageUrl={imageUrl} alt={book.name} size="row" />

              <div className="flex flex-col">
                <div className="flex items-start gap-2 mb-1">
                  <h3 className="font-display text-2xl font-bold text-foreground">{book.name}</h3>
                  {book.coming_soon && (
                    <span className="text-[10px] font-mono font-bold bg-muted text-muted-foreground px-2 py-0.5 rounded-full whitespace-nowrap mt-1.5">
                      Coming Soon
                    </span>
                  )}
                </div>
                {book.author && (
                  <p className="text-sm text-muted-foreground mb-1">by {book.author}</p>
                )}
                {metaParts.length > 0 && (
                  <p className="text-xs font-mono text-muted-foreground mb-3">{metaParts.join(' · ')}</p>
                )}
                {book.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4 mb-4">{book.description}</p>
                )}

                {!book.coming_soon && (
                  <p className="font-mono font-bold text-sm mb-4" style={{ color: sectionColor }}>
                    {book.currency} {Number(book.price).toLocaleString()}
                  </p>
                )}

                <div className="flex flex-wrap gap-3 mt-auto">
                  <AddToCartButton product={book} />
                  <Link
                    href={`/journal/explorer-publications/${book.slug}`}
                    className="inline-flex items-center justify-center h-11 px-5 rounded-lg border border-border text-sm font-semibold hover:border-primary hover:text-primary transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
