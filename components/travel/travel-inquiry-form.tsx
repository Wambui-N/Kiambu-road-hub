'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { CheckCircle2, Loader2, MessageCircle, Plane, Tent, Mountain, PawPrint, Hotel, Waves, Globe, Heart, Backpack } from 'lucide-react'

const TRAVEL_TYPES = [
  { label: 'Camping', value: 'camping', icon: Tent },
  { label: 'Hiking', value: 'hiking', icon: Mountain },
  { label: 'Safari', value: 'safari', icon: PawPrint },
  { label: 'Hotel Bookings', value: 'hotel-bookings', icon: Hotel },
  { label: 'Beach & Coast', value: 'beach-coast', icon: Waves },
  { label: 'Africa Touring', value: 'africa-touring', icon: Globe },
  { label: 'Honeymoon', value: 'honeymoon', icon: Heart },
  { label: 'Budget Travel', value: 'budget-travel', icon: Backpack },
]

const BUDGET_RANGES = [
  'Under KES 10,000',
  'KES 10,000 – 25,000',
  'KES 25,000 – 50,000',
  'KES 50,000 – 100,000',
  'Above KES 100,000',
]

type FormData = {
  name: string
  email: string
  phone: string
  travel_type: string
  travel_dates: string
  people_count: string
  budget_range: string
  message: string
}

const EMPTY: FormData = {
  name: '',
  email: '',
  phone: '',
  travel_type: '',
  travel_dates: '',
  people_count: '',
  budget_range: '',
  message: '',
}

export default function TravelInquiryForm() {
  const [form, setForm] = useState<FormData>(EMPTY)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const set = (key: keyof FormData, value: string) => setForm((p) => ({ ...p, [key]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.phone) {
      toast.error('Name, email, and phone are required.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/travel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          people_count: form.people_count ? parseInt(form.people_count) : null,
        }),
      })
      if (!res.ok) throw new Error('Submission failed')
      setSubmitted(true)
    } catch {
      toast.error('Could not send your inquiry. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-card rounded-lg border border-border p-10 text-center max-w-md w-full mx-auto"
      >
        <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
        <h2 className="font-display text-2xl font-medium mb-3">Inquiry Received!</h2>
        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
          Thank you, {form.name}! Our travel team will contact you within 24 hours to discuss your trip.
          Check your email for a confirmation message.
        </p>
        <Button onClick={() => { setSubmitted(false); setForm(EMPTY) }}>
          Make Another Inquiry
        </Button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-border p-6 sm:p-8 space-y-6">
      <h2 className="font-display text-xl font-bold">Travel Inquiry</h2>
      <p className="text-sm text-muted-foreground -mt-3">
        Tell us about your dream trip and we&apos;ll create a personalised itinerary for you.
      </p>

      {/* Contact details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Full Name *</Label>
          <Input value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Your name" required />
        </div>
        <div className="space-y-1.5">
          <Label>Email *</Label>
          <Input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="your@email.com" required />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>Phone / WhatsApp *</Label>
        <Input type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+254 7XX XXX XXX" required />
      </div>

      {/* Travel type */}
      <div className="space-y-1.5">
        <Label>Travel Type</Label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {TRAVEL_TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => set('travel_type', t.value)}
              className={`p-3 rounded-xl border-2 text-xs font-medium transition-all text-center flex flex-col items-center gap-1.5 ${
                form.travel_type === t.value
                  ? 'border-primary bg-primary/5 text-foreground'
                  : 'border-border hover:border-primary/50 text-muted-foreground'
              }`}
            >
              <t.icon className="w-5 h-5" strokeWidth={1.5} />
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dates + people */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Travel Dates (preferred)</Label>
          <Input value={form.travel_dates} onChange={(e) => set('travel_dates', e.target.value)} placeholder="e.g. 15–20 April 2026" />
        </div>
        <div className="space-y-1.5">
          <Label>Number of People</Label>
          <Input type="number" min="1" value={form.people_count} onChange={(e) => set('people_count', e.target.value)} placeholder="e.g. 2" />
        </div>
      </div>

      {/* Budget */}
      <div className="space-y-1.5">
        <Label>Budget Range (per person)</Label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {BUDGET_RANGES.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => set('budget_range', b)}
              className={`text-left px-4 py-2.5 rounded-xl border-2 text-sm transition-all ${
                form.budget_range === b
                  ? 'border-primary bg-primary/5 font-semibold text-foreground'
                  : 'border-border hover:border-primary/50 text-muted-foreground'
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <Label>Additional Info / Special Requests</Label>
        <Textarea
          value={form.message}
          onChange={(e) => set('message', e.target.value)}
          placeholder="Tell us more about your ideal trip — specific destinations, activities, dietary requirements, special occasions..."
          rows={4}
        />
      </div>

      <Button type="submit" disabled={loading} className="w-full bg-primary hover:bg-primary/90 h-12">
        {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Plane className="w-4 h-4 mr-2" strokeWidth={1.5} />}
        {loading ? 'Sending Inquiry...' : 'Send Travel Inquiry'}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Prefer WhatsApp?{' '}
        <a
          href="https://wa.me/254720950500?text=Hi%2C%20I%27d%20like%20to%20inquire%20about%20a%20travel%20booking"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-600 font-semibold hover:underline inline-flex items-center gap-1"
        >
          <MessageCircle className="w-3.5 h-3.5" /> Chat with us
        </a>
      </p>
    </form>
  )
}
