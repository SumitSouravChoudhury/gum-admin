import {
  useQuery,
  type DefaultError,
  type QueryFunction,
  type QueryKey,
  type UseQueryOptions,
} from '@tanstack/react-query'

// queryFn receives the query context ({ signal, queryKey }) from TanStack Query.
export function useGet<TData>(
  queryKey: QueryKey,
  queryFn: QueryFunction<TData>,
  options: Omit<UseQueryOptions<TData, DefaultError>, 'queryKey' | 'queryFn'> = {},
) {
  return useQuery({ queryKey, queryFn, ...options })
}
