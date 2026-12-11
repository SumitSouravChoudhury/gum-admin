import {
  useMutation,
  type DefaultError,
  type MutationFunction,
  type UseMutationOptions,
} from '@tanstack/react-query'

// Call with mutate(id), e.g. useDelete(deleteUser).
export function useDelete<TData, TVariables>(
  mutationFn: MutationFunction<TData, TVariables>,
  options: Omit<UseMutationOptions<TData, DefaultError, TVariables>, 'mutationFn'> = {},
) {
  return useMutation({ mutationFn, ...options })
}
