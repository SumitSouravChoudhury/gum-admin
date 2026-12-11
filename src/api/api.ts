import type { Page } from '../types'

interface SupabaseResponse {
  data: unknown
  error: Error | null
}

interface SupabaseListResponse extends SupabaseResponse {
  count: number | null
}

// Supabase returns { data, error } instead of throwing. Unwrap it so TanStack Query
// sees failures and the global error handler runs.
// The untyped client can't infer row types, so callers state the result type: unwrap<User[]>(...).
// Once a generated `Database` type is passed to createClient, the cast can go.
export async function unwrap<T>(query: PromiseLike<SupabaseResponse>): Promise<T> {
  const { data, error } = await query
  if (error) throw error
  return data as T
}

// For paginated reads: query must use select(..., { count: 'exact' }).
export async function unwrapPage<T>(query: PromiseLike<SupabaseListResponse>): Promise<Page<T>> {
  const { data, error, count } = await query
  if (error) throw error
  return { rows: data as T[], count: count ?? 0 }
}

// abortSignal() throws on undefined, so only attach a signal when there is one.
export const withSignal = <Q extends { abortSignal: (signal: AbortSignal) => Q }>(
  query: Q,
  signal?: AbortSignal,
) => (signal ? query.abortSignal(signal) : query)

// Escape LIKE wildcards so user input is matched literally in .ilike() filters.
export const escapeLike = (value: string) => value.replace(/[\\%_]/g, '\\$&')
