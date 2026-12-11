import { Navigate, Outlet } from 'react-router'
import { useSession } from '../hooks/useSession'
import { isSupabaseConfigured } from '../lib/supabase'

export default function ProtectedRoute() {
  const { session, loading } = useSession()

  // No backend yet: skip auth so the UI can be built
  if (!isSupabaseConfigured) return <Outlet />

  if (loading) return <p className="p-8 text-gray-500">Loading...</p>
  if (!session) return <Navigate to="/login" replace />

  return <Outlet />
}
