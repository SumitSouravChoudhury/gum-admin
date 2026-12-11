import type { ApiError } from '../types'
import { supabase } from './supabase'

interface WithMeta {
  meta?: Record<string, unknown>
}

// PGRST301: JWT expired or invalid (PostgREST)
const isUnauthorized = (error: ApiError) => error.status === 401 || error.code === 'PGRST301'

export async function handleUnauthorized() {
  await supabase.auth.signOut()
  window.location.assign('/login')
}

// Shared by QueryCache and MutationCache. Set `meta: { silent: true }` on a
// query or mutation to skip the global handling and handle the error locally.
export function handleError(error: ApiError, query?: WithMeta) {
  if (error.name === 'AbortError') return

  if (isUnauthorized(error)) {
    handleUnauthorized()
    return
  }

  if (query?.meta?.silent) return

  console.error(error)
}
