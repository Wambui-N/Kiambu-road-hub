/**
 * Appends the "currently live" filter to an ad_slots query — chain after any
 * page filter (.eq/.in/.or) and before .order(). Mirrors the ad_slots RLS
 * policy exactly: active=true AND within the starts_at/ends_at window.
 *
 * Typed loosely (not against Supabase's PostgrestFilterBuilder generics) —
 * chaining through that type here sends tsc into runaway instantiation depth.
 * Every call site immediately chains `.order(...)` on the result, which still
 * type-checks fine since the return value keeps flowing through the same
 * builder instance.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function filterLiveAdSlots(query: any): any {
  const nowIso = new Date().toISOString()
  return query
    .eq('active', true)
    .or(`starts_at.is.null,starts_at.lte.${nowIso}`)
    .or(`ends_at.is.null,ends_at.gte.${nowIso}`)
}
