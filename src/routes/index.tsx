import { Suspense } from 'react'
import { Navigate } from 'react-router'

import Layout from '../components/Layout'
import PageLoader from '../components/PageLoader'
import ProtectedRoute from '../components/ProtectedRoute'
import { createSentryBrowserRouter } from '../lib/sentry'
import { Home, Login } from './lazyPages'

export const router = createSentryBrowserRouter([
  {
    path: '/login',
    element: (
      <Suspense fallback={<PageLoader />}>
        <Login />
      </Suspense>
    ),
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <Layout />,
        children: [{ path: '/', element: <Home /> }],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
