import {
  useMutation,
  type DefaultError,
  type MutationFunction,
  type UseMutationOptions,
} from '@tanstack/react-query'

// Call with mutate(data), e.g. usePost(createUser).
export function usePost<TData, TVariables>(
  mutationFn: MutationFunction<TData, TVariables>,
  options: Omit<UseMutationOptions<TData, DefaultError, TVariables>, 'mutationFn'> = {},
) {
  return useMutation({ mutationFn, ...options })
}
