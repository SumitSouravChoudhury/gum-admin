import { Link } from 'react-router'

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md p-8 text-center">
      <h1 className="mb-2 text-2xl font-bold">Page not found</h1>
      <Link to="/" className="text-sm text-gray-600 underline">
        Back to home
      </Link>
    </main>
  )
}
