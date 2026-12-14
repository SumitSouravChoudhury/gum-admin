export interface ApiError extends Error {
  status?: number
  code?: string
}

export type QueryParams = Record<string, string | number | boolean>

export interface Page<T> {
  rows: T[]
  count: number
}
