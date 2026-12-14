import { Suspense } from 'react'
import { Link, Outlet } from 'react-router'

import { isSupabaseConfigured, supabase } from '../lib/supabase'
import PageLoader from './PageLoader'

export default function Layout() {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between border-b border-gray-200 px-8 py-4">
        <Link to="/" className="text-lg font-bold">
          Gum Admin
        </Link>
        {isSupabaseConfigured ? (
          <button
            onClick={() => supabase.auth.signOut()}
            className="text-sm text-gray-600 hover:underline"
          >
            Sign out
          </button>
        ) : (
          <span className="rounded bg-amber-100 px-2 py-1 text-xs text-amber-800">No backend</span>
        )}
      </header>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </div>
  )
}
