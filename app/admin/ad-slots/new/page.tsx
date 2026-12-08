import { createClient } from '@/lib/supabase/server'
import AdSlotForm from '@/components/admin/ad-slot-form'

async function getBusinesses() {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('businesses')
      .select('id, name, slug, area:areas(name)')
      .eq('status', 'published')
      .order('name')
    return (data ?? []).map((b) => ({
      id: b.id,
      name: b.name,
      slug: b.slug,
      area: (b.area as { name?: string } | null)?.name ?? null,
    }))
  } catch {
    return []
  }
}

export default async function NewAdSlotPage() {
  const businesses = await getBusinesses()
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Add Ad Slot</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Create a new ad placement</p>
      </div>
      <AdSlotForm businesses={businesses} />
    </div>
  )
}
