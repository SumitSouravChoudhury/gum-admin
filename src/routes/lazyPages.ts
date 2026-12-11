import { lazy } from 'react'

// Each page is its own chunk, so the login screen doesn't download the whole admin.
export const Home = lazy(() => import('../pages/Home'))
export const Login = lazy(() => import('../pages/Login'))
