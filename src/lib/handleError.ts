import { captureException } from '@sentry/react'

import { supabase } from './supabase'

import type { ApiError } from '../types'

interface WithMeta {
  meta?: Record<string, unknown>
}

const isUnauthorized = (error: ApiError) => error.status === 401 || error.code === 'PGRST301'

export async function handleUnauthorized() {
  await supabase.auth.signOut()
  window.location.assign('/login')
}

export function handleError(error: ApiError, query?: WithMeta) {
  if (error.name === 'AbortError') return

  if (isUnauthorized(error)) {
    handleUnauthorized()
    return
  }

  if (query?.meta?.silent) return

  captureException(error)
  console.error(error)
}
