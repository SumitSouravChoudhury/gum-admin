import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(url && anonKey)

// createClient throws on empty values, which would crash the app before React renders.
// Placeholders keep import safe; the app runs in dev mode (auth bypassed) when unconfigured.
export const supabase = createClient(url || 'http://localhost', anonKey || 'missing-anon-key')
