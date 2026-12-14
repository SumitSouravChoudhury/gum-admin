import {
  useQuery,
  type DefaultError,
  type QueryFunction,
  type QueryKey,
  type UseQueryOptions,
} from '@tanstack/react-query'

export function useGet<TData>(
  queryKey: QueryKey,
  queryFn: QueryFunction<TData>,
  options: Omit<UseQueryOptions<TData, DefaultError>, 'queryKey' | 'queryFn'> = {},
) {
  return useQuery({ queryKey, queryFn, ...options })
}
