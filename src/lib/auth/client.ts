import { createClient } from '@supabase/supabase-js'
import type { SupabaseClient } from '@supabase/supabase-js'
import { getSupabaseUrl, getSupabaseAnonKey } from '@/lib/supabase/client'

let clientInstance: SupabaseClient | null = null

export function getAuthClient() {
  if (!clientInstance) {
    const url = getSupabaseUrl()
    const anonKey = getSupabaseAnonKey()
    if (url && anonKey) {
      clientInstance = createClient(url, anonKey)
    }
  }
  return clientInstance
}

export async function signUp(email: string, password: string, metadata?: Record<string, any>) {
  const supabase = getAuthClient()
  if (!supabase) throw new Error('Supabase client not initialized')
  
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: metadata,
    },
  })

  if (error) throw error
  return data
}

export async function signIn(email: string, password: string) {
  const supabase = getAuthClient()
  if (!supabase) throw new Error('Supabase client not initialized')
  
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) throw error
  return data
}

export async function signInWithOAuth(provider: 'google' | 'github') {
  const supabase = getAuthClient()
  if (!supabase) throw new Error('Supabase client not initialized')
  
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${window.location.origin}/auth/callback`,
    },
  })

  if (error) throw error
  return data
}

export async function signOut() {
  const supabase = getAuthClient()
  if (!supabase) throw new Error('Supabase client not initialized')
  
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function getSession() {
  const supabase = getAuthClient()
  if (!supabase) throw new Error('Supabase client not initialized')
  
  const { data: { session }, error } = await supabase.auth.getSession()
  if (error) throw error
  return session
}

export async function getUser() {
  const supabase = getAuthClient()
  if (!supabase) throw new Error('Supabase client not initialized')
  
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error) throw error
  return user
}
