import {
  useMutation,
  type DefaultError,
  type MutationFunction,
  type UseMutationOptions,
} from '@tanstack/react-query'

// Call with mutate({ id, data }), e.g. usePut(updatePost).
export function usePut<TData, TVariables>(
  mutationFn: MutationFunction<TData, TVariables>,
  options: Omit<UseMutationOptions<TData, DefaultError, TVariables>, 'mutationFn'> = {},
) {
  return useMutation({ mutationFn, ...options })
}
