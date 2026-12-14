import {
  useMutation,
  type DefaultError,
  type MutationFunction,
  type UseMutationOptions,
} from '@tanstack/react-query'

export function usePatch<TData, TVariables>(
  mutationFn: MutationFunction<TData, TVariables>,
  options: Omit<UseMutationOptions<TData, DefaultError, TVariables>, 'mutationFn'> = {},
) {
  return useMutation({ mutationFn, ...options })
}
