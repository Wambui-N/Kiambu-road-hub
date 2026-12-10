'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { CheckCircle2, Loader2 } from 'lucide-react'
import HotelPhotoCarousel from '@/components/travel/hotel-photo-carousel'
import type { HotelListing, HotelListingImage } from '@/types/database'

export default function HotelListingDetail({
  hotel,
  images,
}: {
  hotel: HotelListing
  images: HotelListingImage[]
}) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', check_in: '', check_out: '', guests_count: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const set = (key: keyof typeof form, value: string) => setForm((p) => ({ ...p, [key]: value }))

  const photos = images
    .slice()
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((img) => ({
      src: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/store-media/${img.image_path}`,
      alt: img.alt_text || hotel.name,
    }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.phone) {
      toast.error('Name, email, and phone are required.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/hotel-reservation-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hotel_listing_id: hotel.id,
          ...form,
          guests_count: form.guests_count ? parseInt(form.guests_count) : null,
        }),
      })
      if (!res.ok) throw new Error('Submission failed')
      setSubmitted(true)
    } catch {
      toast.error('Could not send your reservation request. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        <HotelPhotoCarousel images={photos} priority />
        <div className="p-6">
          <h1 className="font-display text-2xl font-bold mb-2">{hotel.name}</h1>
          <div className="flex items-center gap-3 mb-4 text-sm font-mono">
            {hotel.location_note && <span className="text-muted-foreground">{hotel.location_note}</span>}
            {hotel.rate_note && <span className="font-bold text-primary">{hotel.rate_note}</span>}
          </div>
          {hotel.description && (
            <p className="text-muted-foreground leading-relaxed text-sm whitespace-pre-line">{hotel.description}</p>
          )}
        </div>
      </div>

      {submitted ? (
        <div className="bg-white rounded-2xl border border-border p-8 text-center">
          <CheckCircle2 className="w-14 h-14 text-primary mx-auto mb-4" />
          <h2 className="font-display text-xl font-bold mb-2">Reservation Request Sent!</h2>
          <p className="text-muted-foreground text-sm">We&apos;ll contact you shortly to confirm your stay at {hotel.name}.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-border p-6 space-y-5">
          <h2 className="font-display text-lg font-bold">Reserve This Hotel</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Full Name *</Label>
              <Input value={form.name} onChange={(e) => set('name', e.target.value)} required />
            </div>
            <div className="space-y-1.5">
              <Label>Email *</Label>
              <Input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} required />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Phone *</Label>
            <Input type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} required />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Check-in</Label>
              <Input type="date" value={form.check_in} onChange={(e) => set('check_in', e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Check-out</Label>
              <Input type="date" value={form.check_out} onChange={(e) => set('check_out', e.target.value)} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Number of Guests</Label>
            <Input type="number" min="1" value={form.guests_count} onChange={(e) => set('guests_count', e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>Message</Label>
            <Textarea value={form.message} onChange={(e) => set('message', e.target.value)} rows={3} />
          </div>
          <Button type="submit" disabled={loading} className="w-full bg-primary hover:bg-primary/90 h-12">
            {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
            {loading ? 'Sending...' : 'Request Reservation'}
          </Button>
        </form>
      )}
    </div>
  )
}
