import { Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router'

import Layout from '../components/Layout'
import PageLoader from '../components/PageLoader'
import ProtectedRoute from '../components/ProtectedRoute'
import { Home, Login } from './lazyPages'

export const router = createBrowserRouter([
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
