import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import AdSlotForm from '@/components/admin/ad-slot-form'

interface Props {
  params: Promise<{ id: string }>
}

async function getFormData(slotId: string) {
  const supabase = await createClient()
  const [{ data: slot }, { data: businesses }] = await Promise.all([
    supabase.from('ad_slots').select('*').eq('id', slotId).single(),
    supabase
      .from('businesses')
      .select('id, name, slug, area:areas(name)')
      .eq('status', 'published')
      .order('name'),
  ])
  return {
    slot,
    businesses: (businesses ?? []).map((b) => ({
      id: b.id,
      name: b.name,
      slug: b.slug,
      area: (b.area as { name?: string } | null)?.name ?? null,
    })),
  }
}

export default async function EditAdSlotPage({ params }: Props) {
  const { id } = await params
  const { slot, businesses } = await getFormData(id)
  if (!slot) notFound()

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/ad-slots" className="text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="font-display text-xl font-bold">Edit Ad Slot</h1>
          <p className="text-xs text-muted-foreground font-mono">{slot.page} · {slot.tier}</p>
        </div>
      </div>
      <AdSlotForm businesses={businesses} initialData={slot} />
    </div>
  )
}
