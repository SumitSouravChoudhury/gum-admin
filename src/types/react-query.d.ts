import type { ApiError } from './api'

// Makes `error` in useQuery / useMutation an ApiError instead of a plain Error.
declare module '@tanstack/react-query' {
  interface Register {
    defaultError: ApiError
  }
}
