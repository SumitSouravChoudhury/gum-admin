import type { FallbackProps } from 'react-error-boundary'

export default function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    <div role="alert" className="mx-auto max-w-md p-8 text-center">
      <h1 className="mb-2 text-xl font-bold">Something went wrong</h1>
      <p className="mb-4 text-sm text-gray-600">{message}</p>
      <button
        onClick={resetErrorBoundary}
        className="rounded bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-700"
      >
        Try again
      </button>
    </div>
  )
}
