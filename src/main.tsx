import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { reactErrorHandler } from '@sentry/react'
import { QueryClientProvider } from '@tanstack/react-query'

import App from './App'
import { queryClient } from './lib/queryClient'
import { initSentry } from './lib/sentry'

import './index.css'

initSentry()

const root = document.getElementById('root')
if (!root) throw new Error('Root element #root not found')

createRoot(root, {
  onCaughtError: reactErrorHandler(),
  onUncaughtError: reactErrorHandler(),
  onRecoverableError: reactErrorHandler(),
}).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
)
