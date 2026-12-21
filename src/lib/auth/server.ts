import { createClient } from '@supabase/supabase-js'
import { cookies } from 'next/headers'
import { getSupabaseUrl, getSupabaseAnonKey } from '@/lib/supabase/client'

export async function getServerSession() {
  const url = getSupabaseUrl()
  const anonKey = getSupabaseAnonKey()
  
  if (!url || !anonKey) {
    throw new Error('Supabase configuration missing')
  }

  const supabase = createClient(url, anonKey)
  
  const { data: { session }, error } = await supabase.auth.getSession()
  if (error) throw error
  return session
}

export async function getServerUser() {
  const url = getSupabaseUrl()
  const anonKey = getSupabaseAnonKey()
  
  if (!url || !anonKey) {
    throw new Error('Supabase configuration missing')
  }

  const supabase = createClient(url, anonKey)
  
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error) throw error
  return user
}

export async function requireAuth() {
  const session = await getServerSession()
  if (!session) {
    throw new Error('Unauthorized')
  }
  return session
}
