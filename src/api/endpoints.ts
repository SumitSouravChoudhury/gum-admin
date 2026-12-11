import type { Session, User } from '@supabase/supabase-js'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import { unwrap } from './api'

// Every Supabase call lives here, wrapped in unwrap<T>(). Fetchers used as a queryFn
// receive the query context, so pass its `signal` through withSignal() to cancel requests.

export const signIn = ({ email, password }: { email: string; password: string }) =>
  isSupabaseConfigured
    ? unwrap<{ user: User; session: Session }>(
        supabase.auth.signInWithPassword({ email, password }),
      )
    : Promise.reject(new Error('Sign in needs Supabase. Add your keys to .env.'))
