import { createClient } from '@/lib/supabase/server'

async function getData() {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('hotel_reservation_inquiries')
      .select('*, hotel:hotel_listings(id, name, slug)')
      .order('created_at', { ascending: false })
    return data ?? []
  } catch { return [] }
}

const STATUS_COLOR: Record<string, string> = {
  new: 'bg-amber-100 text-amber-700',
  contacted: 'bg-blue-100 text-blue-700',
  closed: 'bg-muted text-muted-foreground',
}

export default async function HotelReservationsPage() {
  const items = await getData()
  const newCount = items.filter((i) => i.status === 'new').length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Hotel Reservation Inquiries</h1>
        <p className="text-sm text-muted-foreground mt-0.5">{items.length} total · {newCount} new</p>
      </div>
      <div className="bg-white rounded-xl border border-border overflow-hidden">
        {items.length === 0 ? (
          <div className="text-center py-16"><p className="text-4xl mb-4">🏨</p><p className="text-sm text-muted-foreground">No reservations yet.</p></div>
        ) : (
          <div className="divide-y divide-border">
            {items.map((item) => (
              <div key={item.id} className={`p-4 hover:bg-muted/20 ${item.status === 'new' ? 'bg-amber-50/40' : ''}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-sm">{item.name}</p>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${STATUS_COLOR[item.status] ?? ''}`}>{item.status}</span>
                      {item.hotel && <span className="text-[10px] font-mono text-muted-foreground">re: {item.hotel.name}</span>}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      <a href={`tel:${item.phone}`} className="hover:text-primary">{item.phone}</a> · <a href={`mailto:${item.email}`} className="hover:text-primary">{item.email}</a>
                      {item.check_in && <> · in {item.check_in}</>}
                      {item.check_out && <> · out {item.check_out}</>}
                      {item.guests_count && <> · {item.guests_count} guests</>}
                    </p>
                    {item.message && <p className="text-sm mt-1 text-muted-foreground line-clamp-2">{item.message}</p>}
                  </div>
                  <p className="text-[10px] font-mono text-muted-foreground shrink-0">{new Date(item.created_at).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
