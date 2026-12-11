import type { Session, User } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import type { CreatePostInput, Post, PostListParams, PostSummary, UpdatePostInput } from '../types'
import { unwrap, unwrapPage } from './api'

export const tables = {
  posts: 'posts',
}

interface QueryContext {
  signal?: AbortSignal
}

// abortSignal() throws on undefined, so only attach a signal when there is one.
const withSignal = <Q extends { abortSignal: (signal: AbortSignal) => Q }>(
  query: Q,
  signal?: AbortSignal,
) => (signal ? query.abortSignal(signal) : query)

// Fetchers used as a queryFn receive the query context, so `signal` cancels the request.
// Escape LIKE wildcards so user input is matched literally.
const escapeLike = (value: string) => value.replace(/[\\%_]/g, '\\$&')

// Paginates, filters and selects columns in the database so the browser only gets one small page.
export const fetchPosts = (
  { page, pageSize, search }: PostListParams,
  { signal }: QueryContext = {},
) => {
  const from = (page - 1) * pageSize

  let query = supabase
    .from(tables.posts)
    .select('id, title', { count: 'exact' })
    .order('id')
    .range(from, from + pageSize - 1)

  if (search) query = query.ilike('title', `%${escapeLike(search)}%`)

  return unwrapPage<PostSummary>(withSignal(query, signal))
}

export const fetchPost = (id: number, { signal }: QueryContext = {}) =>
  unwrap<Post>(withSignal(supabase.from(tables.posts).select('*').eq('id', id), signal).single())

export const createPost = (data: CreatePostInput) =>
  unwrap<Post>(supabase.from(tables.posts).insert(data).select('*').single())

export const updatePost = ({ id, data }: { id: number; data: UpdatePostInput }) =>
  unwrap<Post>(supabase.from(tables.posts).update(data).eq('id', id).select('*').single())

export const deletePost = (id: number) =>
  unwrap<null>(supabase.from(tables.posts).delete().eq('id', id))

export const signIn = ({ email, password }: { email: string; password: string }) =>
  unwrap<{ user: User; session: Session }>(supabase.auth.signInWithPassword({ email, password }))
