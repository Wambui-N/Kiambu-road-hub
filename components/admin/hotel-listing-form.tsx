'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import FileUploadField from '@/components/admin/file-upload-field'
import { toast } from 'sonner'
import { slugify } from '@/lib/utils'
import { Plus, X } from 'lucide-react'

interface HotelImage {
  image_path: string
  alt_text: string
}

interface HotelListingFormProps {
  initialData?: Record<string, unknown>
  initialImages?: HotelImage[]
}

const STATUS_OPTIONS = ['draft', 'review', 'published', 'archived']

export default function HotelListingForm({ initialData, initialImages }: HotelListingFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: (initialData?.name as string) ?? '',
    slug: (initialData?.slug as string) ?? '',
    description: (initialData?.description as string) ?? '',
    rate_note: (initialData?.rate_note as string) ?? '',
    location_note: (initialData?.location_note as string) ?? '',
    status: (initialData?.status as string) ?? 'draft',
  })
  const [images, setImages] = useState<HotelImage[]>(initialImages ?? [])

  const selectClass = 'w-full px-3 py-2 rounded-lg border border-border text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary'

  const setField = (key: string, value: string) => {
    setForm((prev) => {
      const updated = { ...prev, [key]: value }
      if (key === 'name' && !initialData) {
        updated.slug = slugify(value)
      }
      return updated
    })
  }

  const setImage = (index: number, patch: Partial<HotelImage>) => {
    setImages((prev) => prev.map((img, i) => (i === index ? { ...img, ...patch } : img)))
  }

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  const addImage = () => {
    setImages((prev) => [...prev, { image_path: '', alt_text: '' }])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.slug) return
    setLoading(true)
    try {
      const supabase = createClient()
      let hotelId = initialData?.id as string | undefined

      if (hotelId) {
        const { error } = await supabase.from('hotel_listings').update(form).eq('id', hotelId)
        if (error) throw error
      } else {
        const { data, error } = await supabase.from('hotel_listings').insert(form).select('id').single()
        if (error) throw error
        hotelId = data.id
      }

      const validImages = images.filter((img) => img.image_path)
      await supabase.from('hotel_listing_images').delete().eq('hotel_listing_id', hotelId)
      if (validImages.length > 0) {
        const { error: imgError } = await supabase.from('hotel_listing_images').insert(
          validImages.map((img, i) => ({
            hotel_listing_id: hotelId,
            image_path: img.image_path,
            alt_text: img.alt_text || null,
            sort_order: i,
          }))
        )
        if (imgError) throw imgError
      }

      if (initialData?.id) {
        toast.success('Hotel listing updated')
        router.refresh()
      } else {
        toast.success('Hotel listing created')
        router.push('/admin/hotel-listings')
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed to save')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-border p-6 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Hotel Name *</Label>
          <Input value={form.name} onChange={(e) => setField('name', e.target.value)} required />
        </div>
        <div className="space-y-1.5">
          <Label>Slug *</Label>
          <Input value={form.slug} onChange={(e) => setField('slug', e.target.value)} className="font-mono text-sm" required />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>Description</Label>
        <Textarea value={form.description} onChange={(e) => setField('description', e.target.value)} rows={4} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <Label>Rate Note</Label>
          <Input value={form.rate_note} onChange={(e) => setField('rate_note', e.target.value)} placeholder="e.g. From KES 8,500/night" />
        </div>
        <div className="space-y-1.5">
          <Label>Location</Label>
          <Input value={form.location_note} onChange={(e) => setField('location_note', e.target.value)} placeholder="e.g. Karen, Nairobi" />
        </div>
        <div className="space-y-1.5">
          <Label>Status</Label>
          <select value={form.status} onChange={(e) => setField('status', e.target.value)} className={selectClass}>
            {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="space-y-3">
        <Label>Photos</Label>
        {images.map((img, i) => (
          <div key={i} className="border border-border rounded-lg p-4 space-y-3 relative">
            <button
              type="button"
              onClick={() => removeImage(i)}
              className="absolute top-3 right-3 p-1 rounded-md hover:bg-muted text-muted-foreground"
              aria-label="Remove photo"
            >
              <X className="w-4 h-4" />
            </button>
            <FileUploadField
              label={`Photo ${i + 1}`}
              bucket="store-media"
              folder="hotel-listings"
              accept="image/jpeg,image/png,image/webp"
              value={img.image_path}
              onChange={(path) => setImage(i, { image_path: path })}
            />
            <div className="space-y-1.5">
              <Label>Alt Text</Label>
              <Input value={img.alt_text} onChange={(e) => setImage(i, { alt_text: e.target.value })} placeholder="Describe the photo" />
            </div>
          </div>
        ))}
        <Button type="button" variant="outline" onClick={addImage}>
          <Plus className="w-4 h-4 mr-1" /> Add another photo
        </Button>
      </div>

      <Button type="submit" disabled={loading} className="bg-primary hover:bg-primary/90">
        {loading ? 'Saving...' : initialData?.id ? 'Save Changes' : 'Create Hotel Listing'}
      </Button>
    </form>
  )
}
