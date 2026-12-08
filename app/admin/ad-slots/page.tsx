import Link from 'next/link'
import { Plus } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import DeleteRecordButton from '@/components/admin/delete-record-button'
import type { AdSlot } from '@/types/database'

async function getData() {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('ad_slots')
      .select('*, advertiser:businesses(id, name, slug)')
      .order('page')
      .order('tier')
      .order('position')
    return data ?? []
  } catch { return [] }
}

const TIER_COLOR: Record<string, string> = {
  primary: 'bg-amber-100 text-amber-700',
  secondary: 'bg-blue-100 text-blue-700',
  tertiary: 'bg-muted text-muted-foreground',
}

const STATUS_COLOR: Record<string, string> = {
  Live: 'bg-green-100 text-green-700',
  Scheduled: 'bg-blue-100 text-blue-700',
  Expired: 'bg-red-100 text-red-700',
  Paused: 'bg-muted text-muted-foreground',
}

function getAdSlotStatus(slot: Pick<AdSlot, 'active' | 'starts_at' | 'ends_at'>): keyof typeof STATUS_COLOR {
  if (!slot.active) return 'Paused'
  const now = Date.now()
  if (slot.starts_at && new Date(slot.starts_at).getTime() > now) return 'Scheduled'
  if (slot.ends_at && new Date(slot.ends_at).getTime() < now) return 'Expired'
  return 'Live'
}

function formatDate(iso: string | null) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default async function AdSlotsPage() {
  const slots = await getData()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold">Ad Slots</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{slots.length} slots configured</p>
        </div>
        <Link href="/admin/ad-slots/new">
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-1" /> Add Ad Slot
          </Button>
        </Link>
      </div>
      <div className="bg-white rounded-xl border border-border overflow-hidden">
        {slots.length === 0 ? (
          <div className="text-center py-16">
            <p className="font-semibold mb-1">No ad slots configured</p>
            <p className="text-sm text-muted-foreground">Add an ad slot to start serving ads.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-4 py-3 font-mono text-xs text-muted-foreground">Page</th>
                  <th className="text-left px-4 py-3 font-mono text-xs text-muted-foreground">Tier</th>
                  <th className="text-left px-4 py-3 font-mono text-xs text-muted-foreground">Title</th>
                  <th className="text-left px-4 py-3 font-mono text-xs text-muted-foreground">Advertiser</th>
                  <th className="text-left px-4 py-3 font-mono text-xs text-muted-foreground">Schedule</th>
                  <th className="text-left px-4 py-3 font-mono text-xs text-muted-foreground">Status</th>
                  <th className="text-left px-4 py-3 font-mono text-xs text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {slots.map((slot) => {
                  const advertiser = slot.advertiser as { name?: string; slug?: string } | null
                  const status = getAdSlotStatus(slot)
                  return (
                    <tr key={slot.id} className="hover:bg-muted/20">
                      <td className="px-4 py-3 font-mono text-xs">{slot.page}</td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${TIER_COLOR[slot.tier] ?? ''}`}>{slot.tier}</span>
                      </td>
                      <td className="px-4 py-3 text-sm">{slot.ad_title ?? '—'}</td>
                      <td className="px-4 py-3 text-sm">
                        {advertiser?.name ? (
                          <Link href={`/directory/business/${advertiser.slug}`} className="text-primary hover:underline" target="_blank">
                            {advertiser.name}
                          </Link>
                        ) : '—'}
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground font-mono whitespace-nowrap">
                        {formatDate(slot.starts_at)} → {formatDate(slot.ends_at)}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${STATUS_COLOR[status]}`}>{status}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-3 items-center">
                          <Link href={`/admin/ad-slots/${slot.id}`} className="text-xs text-primary hover:underline">Edit</Link>
                          <DeleteRecordButton table="ad_slots" id={slot.id} name={slot.ad_title ?? slot.page} />
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
