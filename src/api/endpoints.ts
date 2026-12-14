import type { Session, User } from '@supabase/supabase-js'

import { isSupabaseConfigured, supabase } from '../lib/supabase'
import { unwrap } from './api'

export const signIn = ({ email, password }: { email: string; password: string }) =>
  isSupabaseConfigured
    ? unwrap<{ user: User; session: Session }>(
        supabase.auth.signInWithPassword({ email, password }),
      )
    : Promise.reject(new Error('Sign in needs Supabase. Add your keys to .env.'))
