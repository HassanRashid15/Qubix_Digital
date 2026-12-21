import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { getSupabaseUrl, getSupabaseAnonKey } from '@/lib/supabase/client'

export async function GET() {
  try {
    const url = getSupabaseUrl()
    const anonKey = getSupabaseAnonKey()

    if (!url || !anonKey) {
      return NextResponse.json({ error: 'Supabase not configured' }, { status: 502 })
    }

    const supabase = createClient(url, anonKey)

    // Fetch counts from various tables
    const [
      { count: projects },
      { count: services },
      { count: blogPosts },
      { count: teamMembers },
      { count: contactSubmissions },
      { count: newsletterSubscribers },
    ] = await Promise.all([
      supabase.from('projects').select('*', { count: 'exact', head: true }),
      supabase.from('services').select('*', { count: 'exact', head: true }),
      supabase.from('blog_posts').select('*', { count: 'exact', head: true }),
      supabase.from('team_members').select('*', { count: 'exact', head: true }),
      supabase.from('contact_submissions').select('*', { count: 'exact', head: true }),
      supabase.from('newsletter_subscriptions').select('*', { count: 'exact', head: true }),
    ])

    return NextResponse.json({
      projects: projects || 0,
      services: services || 0,
      blogPosts: blogPosts || 0,
      teamMembers: teamMembers || 0,
      contactSubmissions: contactSubmissions || 0,
      newsletterSubscribers: newsletterSubscribers || 0,
    })
  } catch (error) {
    console.error('Error fetching admin stats:', error)
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    )
  }
}
