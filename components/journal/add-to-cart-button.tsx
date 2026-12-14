'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ShoppingCart, CheckCircle2 } from 'lucide-react'
import { useCart } from '@/lib/hooks/use-cart'
import type { StoreProduct } from '@/types/database'

export default function AddToCartButton({
  product,
  fullWidth = false,
  className = '',
}: {
  product: StoreProduct
  fullWidth?: boolean
  className?: string
}) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  if (product.coming_soon) {
    return (
      <Button disabled className={`${fullWidth ? 'w-full' : ''} h-11 ${className}`}>
        Not Yet Available
      </Button>
    )
  }

  const handleAddToCart = () => {
    addItem({
      product_id: product.id,
      name: product.name,
      price: Number(product.price),
      currency: product.currency,
      product_type: product.product_type,
      image_path: product.image_path,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <Button onClick={handleAddToCart} className={`${fullWidth ? 'w-full' : ''} bg-primary hover:bg-primary/90 h-11 ${className}`}>
      {added ? <CheckCircle2 className="w-4 h-4 mr-2" /> : <ShoppingCart className="w-4 h-4 mr-2" />}
      {added ? 'Added to Cart' : 'Add to Cart'}
    </Button>
  )
}
