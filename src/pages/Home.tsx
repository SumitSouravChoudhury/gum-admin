import { keepPreviousData, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState, type ChangeEvent } from 'react'
import { fetchPosts } from '../api/endpoints'
import { queryKeys } from '../api/queryKeys'
import { useDebounce } from '../hooks/useDebounce'
import { useGet } from '../hooks/useGet'

const PAGE_SIZE = 10

export default function Home() {
  const queryClient = useQueryClient()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 400)

  const params = { page, pageSize: PAGE_SIZE, search: debouncedSearch }
  const { data, isPending, isPlaceholderData, error } = useGet(
    queryKeys.posts.list(params),
    (ctx) => fetchPosts(params, ctx),
    // Keep showing the previous page while the next one loads
    { placeholderData: keepPreviousData },
  )

  const totalPages = Math.max(1, Math.ceil((data?.count ?? 0) / PAGE_SIZE))
  const hasNext = page < totalPages

  // Warm the cache for the next page so "Next" feels instant
  useEffect(() => {
    if (!hasNext || isPlaceholderData) return
    const next = { page: page + 1, pageSize: PAGE_SIZE, search: debouncedSearch }
    queryClient.prefetchQuery({
      queryKey: queryKeys.posts.list(next),
      queryFn: (ctx) => fetchPosts(next, ctx),
    })
  }, [hasNext, isPlaceholderData, page, debouncedSearch, queryClient])

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
    setPage(1)
  }

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-4 text-2xl font-bold">Posts</h1>
      <input
        type="search"
        value={search}
        onChange={handleSearch}
        placeholder="Search posts"
        aria-label="Search posts"
        className="mb-4 w-full rounded border border-gray-300 p-2"
      />
      {isPending && <p className="text-gray-500">Loading...</p>}
      {error && <p className="text-red-600">{error.message}</p>}
      <ul className={`space-y-2 ${isPlaceholderData ? 'opacity-60' : ''}`}>
        {data?.rows.map((post) => (
          <li key={post.id} className="rounded border border-gray-200 p-3">
            {post.title}
          </li>
        ))}
      </ul>
      <nav className="mt-4 flex items-center justify-between text-sm">
        <button
          onClick={() => setPage((p) => p - 1)}
          disabled={page === 1}
          className="rounded border border-gray-300 px-3 py-1 disabled:opacity-50"
        >
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={!hasNext || isPlaceholderData}
          className="rounded border border-gray-300 px-3 py-1 disabled:opacity-50"
        >
          Next
        </button>
      </nav>
    </main>
  )
}
