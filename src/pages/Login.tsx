import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { signIn } from '../api/endpoints'
import { usePost } from '../hooks/usePost'
import { useSession } from '../hooks/useSession'

export default function Login() {
  const navigate = useNavigate()
  const { session } = useSession()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Handled on this screen, so skip the global handler
  const login = usePost(signIn, {
    meta: { silent: true },
    onSuccess: () => navigate('/', { replace: true }),
  })

  if (session) return <Navigate to="/" replace />

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    login.mutate({ email, password })
  }

  return (
    <main className="mx-auto max-w-sm p-8">
      <h1 className="mb-4 text-2xl font-bold">Sign in</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
          className="w-full rounded border border-gray-300 p-2"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
          className="w-full rounded border border-gray-300 p-2"
        />
        {login.error && <p className="text-sm text-red-600">{login.error.message}</p>}
        <button
          type="submit"
          disabled={login.isPending}
          className="w-full rounded bg-gray-900 p-2 text-white hover:bg-gray-700 disabled:opacity-50"
        >
          {login.isPending ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </main>
  )
}
