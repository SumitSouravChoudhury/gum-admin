import { Link } from 'react-router'

export default function NotFound() {
  return (
    <main className="flex justify-center p-8">
      <div className="flex w-full max-w-md flex-col items-center gap-3 text-center">
        <h1 className="text-2xl font-bold">Page not found</h1>
        <Link to="/" className="text-sm text-gray-600 underline">
          Back to home
        </Link>
      </div>
    </main>
  )
}
