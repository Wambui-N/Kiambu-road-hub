import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import HotelListingForm from '@/components/admin/hotel-listing-form'

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditHotelListingPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()
  const { data: item } = await supabase.from('hotel_listings').select('*').eq('id', id).single()

  if (!item) notFound()

  const { data: images } = await supabase
    .from('hotel_listing_images')
    .select('*')
    .eq('hotel_listing_id', id)
    .order('sort_order')

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/hotel-listings" className="text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="font-display text-2xl font-bold">Edit Hotel</h1>
          <p className="text-sm text-muted-foreground mt-0.5 font-mono">{item.slug}</p>
        </div>
      </div>
      <HotelListingForm
        initialData={item as Record<string, unknown>}
        initialImages={(images ?? []).map((img) => ({ image_path: img.image_path, alt_text: img.alt_text ?? '' }))}
      />
    </div>
  )
}
