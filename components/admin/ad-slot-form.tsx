'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import FileUploadField from '@/components/admin/file-upload-field'
import BusinessPicker, { type PickerBusiness } from '@/components/admin/business-picker'
import { toast } from 'sonner'
import { Loader2, X } from 'lucide-react'

interface AdSlotFormProps {
  businesses: PickerBusiness[]
  initialData?: Record<string, unknown>
}

const toDateInput = (iso: string | null | undefined) => (iso ? iso.slice(0, 10) : '')

export default function AdSlotForm({ businesses, initialData }: AdSlotFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    page: (initialData?.page as string) ?? '',
    tier: (initialData?.tier as string) ?? 'secondary',
    position: String((initialData?.position as number) ?? 1),
    advertiser_id: (initialData?.advertiser_id as string) ?? '',
    ad_title: (initialData?.ad_title as string) ?? '',
    ad_link_url: (initialData?.ad_link_url as string) ?? '',
    active: initialData ? Boolean(initialData.active) : true,
    starts_at: toDateInput(initialData?.starts_at as string | null | undefined),
    ends_at: toDateInput(initialData?.ends_at as string | null | undefined),
  })

  // ad_image_path is stored as a full URL on this table (unlike articles),
  // so we track a fresh upload separately from the existing stored URL —
  // composing the final URL at submit time rather than fighting
  // FileUploadField's relative-path assumptions.
  const existingImageUrl = (initialData?.ad_image_path as string) ?? ''
  const [uploadedPath, setUploadedPath] = useState('')
  const [imageRemoved, setImageRemoved] = useState(false)

  const setField = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleBusinessChange = (id: string | null) => {
    setField('advertiser_id', id ?? '')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (form.starts_at && form.ends_at && form.ends_at < form.starts_at) {
      toast.error('End date must be on or after the start date.')
      return
    }

    setLoading(true)
    try {
      const supabase = createClient()
      const payload = {
        page: form.page,
        tier: form.tier,
        position: parseInt(form.position, 10) || 1,
        advertiser_id: form.advertiser_id || null,
        ad_title: form.ad_title || null,
        ad_image_path: uploadedPath
          ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/ad-media/${uploadedPath}`
          : imageRemoved
            ? null
            : existingImageUrl || null,
        ad_link_url: form.ad_link_url || null,
        active: form.active,
        starts_at: form.starts_at ? new Date(`${form.starts_at}T00:00:00`).toISOString() : null,
        ends_at: form.ends_at ? new Date(`${form.ends_at}T23:59:59`).toISOString() : null,
      }

      if (initialData?.id) {
        const { error } = await supabase.from('ad_slots').update(payload).eq('id', initialData.id as string)
        if (error) throw error
        toast.success('Ad slot updated')
        router.refresh()
      } else {
        const { error } = await supabase.from('ad_slots').insert(payload)
        if (error) throw error
        toast.success('Ad slot created')
        router.push('/admin/ad-slots')
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed to save')
    } finally {
      setLoading(false)
    }
  }

  const selectClass = 'w-full px-3 py-2 rounded-lg border border-border text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary'

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-border p-6 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1.5 sm:col-span-2">
          <Label>Page *</Label>
          <Input
            value={form.page}
            onChange={(e) => setField('page', e.target.value)}
            placeholder="e.g. directory/eat-drink-stay, journal/health-digest, global"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label>Tier</Label>
          <select value={form.tier} onChange={(e) => setField('tier', e.target.value)} className={selectClass}>
            <option value="primary">Primary</option>
            <option value="secondary">Secondary</option>
            <option value="tertiary">Tertiary</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Position</Label>
          <Input type="number" min={1} value={form.position} onChange={(e) => setField('position', e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label>Advertiser (optional)</Label>
          <BusinessPicker businesses={businesses} value={form.advertiser_id || null} onChange={handleBusinessChange} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>Ad Title</Label>
        <Input value={form.ad_title} onChange={(e) => setField('ad_title', e.target.value)} placeholder="Shown as a fallback label if no image" />
      </div>

      {existingImageUrl && !imageRemoved && !uploadedPath ? (
        <div className="space-y-1.5">
          <Label>Ad Image</Label>
          <div className="flex items-center gap-3 border border-border rounded-lg p-3">
            <div className="relative w-16 h-16 rounded-md overflow-hidden bg-muted shrink-0">
              <Image src={existingImageUrl} alt="Current ad image" fill sizes="64px" className="object-cover" />
            </div>
            <p className="text-xs text-muted-foreground flex-1">Current image</p>
            <button
              type="button"
              onClick={() => setImageRemoved(true)}
              className="p-1.5 rounded-md hover:bg-muted text-muted-foreground shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <FileUploadField
          label="Ad Image"
          bucket="ad-media"
          folder="ads"
          accept="image/jpeg,image/png,image/webp,image/gif"
          value={uploadedPath}
          onChange={(path) => {
            setUploadedPath(path)
            if (path) setImageRemoved(false)
          }}
        />
      )}

      <div className="space-y-1.5">
        <Label>Link URL</Label>
        <Input value={form.ad_link_url} onChange={(e) => setField('ad_link_url', e.target.value)} placeholder="https://..." />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <Label>Starts</Label>
          <Input type="date" value={form.starts_at} onChange={(e) => setField('starts_at', e.target.value)} />
          <p className="text-xs text-muted-foreground">Leave blank to start immediately.</p>
        </div>
        <div className="space-y-1.5">
          <Label>Ends</Label>
          <Input type="date" value={form.ends_at} onChange={(e) => setField('ends_at', e.target.value)} />
          <p className="text-xs text-muted-foreground">Leave blank to run indefinitely.</p>
        </div>
        <div className="space-y-1.5">
          <Label>Status</Label>
          <select
            value={form.active ? 'active' : 'paused'}
            onChange={(e) => setField('active', e.target.value === 'active')}
            className={selectClass}
          >
            <option value="active">Active</option>
            <option value="paused">Paused</option>
          </select>
          <p className="text-xs text-muted-foreground">Paused overrides the schedule — the ad won&apos;t show even within its dates.</p>
        </div>
      </div>

      <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={loading}>
        {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
        {loading ? 'Saving...' : initialData ? 'Update Ad Slot' : 'Create Ad Slot'}
      </Button>
    </form>
  )
}
