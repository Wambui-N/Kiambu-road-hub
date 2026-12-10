import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { checkRateLimit } from '@/lib/rate-limit'

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
    const rl = checkRateLimit(`hotel-reservation-inquiry:${ip}`, { limit: 3, windowSeconds: 3600 })
    if (!rl.allowed) {
      return NextResponse.json({ error: 'Too many requests.' }, { status: 429 })
    }

    const body = await req.json()
    const { hotel_listing_id, name, email, phone, check_in, check_out, guests_count, message } = body

    if (!name?.trim() || !email?.trim() || !phone?.trim()) {
      return NextResponse.json({ error: 'All required fields must be filled.' }, { status: 400 })
    }

    const supabase = await createAdminClient()
    const { error } = await supabase.from('hotel_reservation_inquiries').insert({
      hotel_listing_id: hotel_listing_id || null,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      check_in: check_in?.trim() || null,
      check_out: check_out?.trim() || null,
      guests_count: guests_count ? Number(guests_count) : null,
      message: message?.trim() || null,
      status: 'new',
    })

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
