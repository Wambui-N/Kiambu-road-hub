import Link from 'next/link'
import Image from 'next/image'
import { BookOpen, ShoppingBag } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import type { ProductType, StoreProduct } from '@/types/database'

async function getProducts(productType: ProductType): Promise<StoreProduct[]> {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('store_products')
      .select('*')
      .eq('status', 'published')
      .eq('product_type', productType)
      .order('sort_order', { ascending: true })
    return data ?? []
  } catch {
    return []
  }
}

export default async function StoreProductsGrid({
  productType,
  basePath,
  sectionColor,
}: {
  productType: ProductType
  basePath: string
  sectionColor: string
}) {
  const products = await getProducts(productType)
  const isEbook = productType === 'ebook'

  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        {isEbook
          ? <BookOpen className="w-14 h-14 text-primary mx-auto mb-5" strokeWidth={1.5} />
          : <ShoppingBag className="w-14 h-14 text-primary mx-auto mb-5" strokeWidth={1.5} />}
        <h2 className="font-display text-2xl font-semibold mb-3">{isEbook ? 'Publications coming soon' : 'Merchandise coming soon'}</h2>
        <p className="text-muted-foreground text-sm max-w-md mx-auto">
          {isEbook ? 'Our ebook catalog is coming together.' : 'Our merchandise store is coming together.'} Check back shortly.
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <p className="text-xs font-mono text-muted-foreground">
          {products.length} item{products.length !== 1 ? 's' : ''} available
        </p>
        <Link href="/cart" className="text-xs font-mono font-semibold hover:underline" style={{ color: sectionColor }}>
          View Cart →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {products.map((product) => {
          const imageUrl = product.image_path
            ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/store-media/${product.image_path}`
            : null
          return (
            <Link
              key={product.id}
              href={`${basePath}/${product.slug}`}
              className="group bg-white rounded-2xl border border-border overflow-hidden hover:border-primary hover:shadow-md transition-all flex flex-col"
            >
              <div className="relative h-40 overflow-hidden bg-muted shrink-0 flex items-center justify-center">
                {imageUrl ? (
                  <Image src={imageUrl} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 50vw" />
                ) : (
                  isEbook
                    ? <BookOpen className="w-10 h-10 text-primary" strokeWidth={1.5} />
                    : <ShoppingBag className="w-10 h-10 text-primary" strokeWidth={1.5} />
                )}
                {product.coming_soon && (
                  <span className="absolute top-3 left-3 text-[10px] font-mono font-bold bg-black/70 text-white px-2 py-0.5 rounded-full">
                    Coming Soon
                  </span>
                )}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors leading-snug mb-2">
                  {product.name}
                </h3>
                {product.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-3">{product.description}</p>
                )}
                {product.coming_soon ? (
                  <p className="font-mono text-xs text-muted-foreground mt-auto pt-2">Not yet available</p>
                ) : (
                  <p className="font-mono font-bold mt-auto pt-2 text-sm" style={{ color: sectionColor }}>
                    {product.currency} {Number(product.price).toLocaleString()}
                  </p>
                )}
              </div>
            </Link>
          )
        })}
      </div>
    </>
  )
}
