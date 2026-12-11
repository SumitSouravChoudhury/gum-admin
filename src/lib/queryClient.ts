import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import type { ApiError } from '../types'
import { handleError } from './handleError'

// Postgres/PostgREST errors carry a `code` and are not worth retrying.
// Network failures and 5xx responses are.
const shouldRetry = (failureCount: number, error: ApiError) =>
  (!error.code || (error.status ?? 0) >= 500) && failureCount < 2

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => handleError(error, query),
  }),
  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) => handleError(error, mutation),
  }),
  defaultOptions: {
    queries: { retry: shouldRetry },
  },
})
