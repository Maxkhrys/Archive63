import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

/**
 * True when both Supabase env vars are present. When false, the app falls back
 * to a localStorage-backed store (seeded from the bundled data) so the
 * storefront and admin still work without a backend configured.
 */
export const isSupabaseConfigured = Boolean(url && anonKey)

export const supabase = isSupabaseConfigured
  ? createClient(url, anonKey, {
      auth: { persistSession: true, autoRefreshToken: true },
    })
  : null

/** Public bucket used for admin image uploads. */
export const MEDIA_BUCKET = 'media'
