import type { Page } from '../types'

interface SupabaseResponse {
  data: unknown
  error: Error | null
}

interface SupabaseListResponse extends SupabaseResponse {
  count: number | null
}

export async function unwrap<T>(query: PromiseLike<SupabaseResponse>): Promise<T> {
  const { data, error } = await query
  if (error) throw error
  return data as T
}

export async function unwrapPage<T>(query: PromiseLike<SupabaseListResponse>): Promise<Page<T>> {
  const { data, error, count } = await query
  if (error) throw error
  return { rows: data as T[], count: count ?? 0 }
}

export const withSignal = <Q extends { abortSignal: (signal: AbortSignal) => Q }>(
  query: Q,
  signal?: AbortSignal,
) => (signal ? query.abortSignal(signal) : query)

export const escapeLike = (value: string) => value.replace(/[\\%_]/g, '\\$&')
