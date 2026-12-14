import Link from 'next/link'
import BookCover from '@/components/journal/book-cover'
import AddToCartButton from '@/components/journal/add-to-cart-button'
import type { StoreProduct } from '@/types/database'

export default function BookDetail({ product, sectionColor }: { product: StoreProduct; sectionColor: string }) {
  const imageUrl = product.image_path
    ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/store-media/${product.image_path}`
    : null

  const metaRows = [
    product.format ? { label: 'Format', value: product.format } : null,
    product.page_count ? { label: 'Pages', value: String(product.page_count) } : null,
  ].filter((row): row is { label: string; value: string } => row !== null)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
      <div className="group">
        <BookCover imageUrl={imageUrl} alt={product.name} size="detail" />
      </div>

      <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2">
          <h1 className="font-display text-2xl font-bold">{product.name}</h1>
          {product.coming_soon && (
            <span className="text-[10px] font-mono font-bold bg-muted text-muted-foreground px-2 py-0.5 rounded-full whitespace-nowrap">
              Coming Soon
            </span>
          )}
        </div>

        {product.author && <p className="text-sm text-muted-foreground -mt-2">by {product.author}</p>}

        {metaRows.length > 0 && (
          <dl className="flex flex-wrap gap-x-6 gap-y-1 text-xs font-mono text-muted-foreground border-y border-border py-3">
            {metaRows.map((row) => (
              <div key={row.label} className="flex gap-1.5">
                <dt className="uppercase tracking-wide">{row.label}:</dt>
                <dd className="text-foreground">{row.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {!product.coming_soon && (
          <p className="font-mono font-bold text-xl" style={{ color: sectionColor }}>
            {product.currency} {Number(product.price).toLocaleString()}
          </p>
        )}

        {product.description && (
          <p className="text-muted-foreground leading-relaxed text-sm whitespace-pre-line">{product.description}</p>
        )}

        <AddToCartButton product={product} fullWidth />

        <p className="text-center text-xs text-muted-foreground">
          <Link href="/cart" className="font-semibold hover:underline" style={{ color: sectionColor }}>
            View Cart →
          </Link>
        </p>

        {!product.coming_soon && (
          <p className="text-xs text-muted-foreground text-center pt-2 border-t border-border">
            Digital delivery — you&apos;ll receive a download link by email once your order is confirmed.
          </p>
        )}
      </div>
    </div>
  )
}
