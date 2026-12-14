import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'

import { handleError } from './handleError'

import type { ApiError } from '../types'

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
