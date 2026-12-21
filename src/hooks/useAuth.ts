import { useState, useEffect } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { getSession, getUser } from '@/lib/auth/client'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadAuth() {
      try {
        const [sessionData, userData] = await Promise.all([
          getSession(),
          getUser(),
        ])
        setSession(sessionData)
        setUser(userData)
      } catch (error) {
        console.error('Error loading auth:', error)
      } finally {
        setLoading(false)
      }
    }

    loadAuth()
  }, [])

  return {
    user,
    session,
    loading,
    isAuthenticated: !!user,
  }
}
