export interface Post {
  id: number
  userId: number
  title: string
  body: string
}

// Columns the list screen needs. Selecting fewer columns keeps payloads small.
export type PostSummary = Pick<Post, 'id' | 'title'>

export interface PostListParams {
  page: number
  pageSize: number
  search?: string
}

export type CreatePostInput = Omit<Post, 'id'>

export type UpdatePostInput = Partial<CreatePostInput>
