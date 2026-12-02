import {hasSanity} from './sanity'
import {getClient} from './sanity.server'
import {localFetch} from './local-dataset'
import {nairobiToday} from './time'
import * as Q from './queries'

/** Runs a GROQ query against Sanity, or against the local sample content when Sanity is not configured. */
// Published content is kept in memory for a short while, so repeat visits served by the
// same worker do not wait on Sanity each time. Drafts (preview) are never cached.
const CACHE_MS = 60_000
const cache = new Map<string, {at: number; value: Promise<unknown>}>()

export async function fetchContent<T>(query: string, preview = false, params: Record<string, unknown> = {}): Promise<T> {
  const now = new Date()
  const allParams = {now: now.toISOString(), today: nairobiToday(now), ...params}
  if (!hasSanity) return localFetch<T>(query, allParams)
  if (preview) return getClient(true).fetch<T>(query, allParams)
  const key = JSON.stringify([query, allParams.today, params])
  const hit = cache.get(key)
  if (hit && now.getTime() - hit.at < CACHE_MS) return hit.value as Promise<T>
  const value = getClient(false).fetch<T>(query, allParams)
  cache.set(key, {at: now.getTime(), value})
  value.catch(() => cache.delete(key))
  if (cache.size > 100) cache.delete(cache.keys().next().value!)
  return value
}

export type PortableTextValue = unknown[]

export type Settings = {
  shortTitle: string
  eventName: string
  edition?: string
  startDate: string
  endDate: string
  city: string
  country: string
  venueName?: string
  eventPhase?: string
  organizerLine?: string
  contactEmail: string
  contacts?: Array<{_key: string; label: string; name?: string; email?: string; phone?: string; note?: string}>
  footerNote?: string
  logo?: import('./image').SanityImage
  socialImage?: import('./image').SanityImage
  notice?: {active?: boolean; message?: string; href?: string; until?: string}
}

const FALLBACK_SETTINGS: Settings = {
  shortTitle: 'WIRE',
  eventName: 'Wildlife Inter-Regional Enforcement (WIRE) Forum',
  edition: '10th',
  startDate: '2026-11-03',
  endDate: '2026-11-06',
  city: 'Nairobi',
  country: 'Kenya',
  contactEmail: 'unodc-wire@un.org',
}

export async function getSettings(preview = false): Promise<Settings> {
  const s = await fetchContent<Settings | null>(Q.SETTINGS_QUERY, preview)
  return {...FALLBACK_SETTINGS, ...(s ?? {})}
}

export {Q}
