import type { PostListParams } from '../types'

// One place for query keys so reads, prefetches and invalidation always match.
export const queryKeys = {
  posts: {
    all: ['posts'] as const,
    list: (params: PostListParams) => ['posts', 'list', params] as const,
    detail: (id: number) => ['posts', id] as const,
  },
}
