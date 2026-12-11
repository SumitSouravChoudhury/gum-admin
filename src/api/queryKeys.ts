// One place for query keys so reads, prefetches and invalidation always match.
// Add a group per resource, most general key first, e.g.
//   users: { all: ['users'] as const, detail: (id: number) => ['users', id] as const },
export const queryKeys = {}
