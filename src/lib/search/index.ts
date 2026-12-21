import { createClient } from '@supabase/supabase-js'
import { getSupabaseUrl, getSupabaseAnonKey } from '@/lib/supabase/client'
import type { ProjectRow, TeamRow, ServiceRow, BlogPostRow } from '@/lib/supabase/types'

export interface SearchResult {
  id: string
  title: string
  description?: string
  type: 'project' | 'service' | 'blog' | 'team'
  url: string
  relevance: number
}

export class SearchService {
  private supabase: ReturnType<typeof createClient> | null = null

  constructor() {
    const url = getSupabaseUrl()
    const anonKey = getSupabaseAnonKey()
    if (url && anonKey) {
      this.supabase = createClient(url, anonKey)
    }
  }

  async search(query: string, options?: {
    types?: Array<'project' | 'service' | 'blog' | 'team'>
    limit?: number
  }): Promise<SearchResult[]> {
    if (!this.supabase || !query.trim()) {
      return []
    }

    const results: SearchResult[] = []
    const limit = options?.limit || 10
    const types = options?.types || ['project', 'service', 'blog', 'team']

    // Search projects
    if (types.includes('project')) {
      const { data: projects } = await this.supabase
        .from('projects')
        .select('id, title, description, slug')
        .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
        .limit(limit)

      if (projects) {
        results.push(...(projects as Pick<ProjectRow, 'id' | 'title' | 'description' | 'slug'>[]).map(p => ({
          id: p.id,
          title: p.title,
          description: p.description ?? undefined,
          type: 'project' as const,
          url: `/projects/${p.slug}`,
          relevance: this.calculateRelevance(query, p.title, p.description ?? undefined),
        })))
      }
    }

    // Search services
    if (types.includes('service')) {
      const { data: services } = await this.supabase
        .from('services')
        .select('id, title, description, slug')
        .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
        .limit(limit)

      if (services) {
        results.push(...(services as Pick<ServiceRow, 'id' | 'title' | 'description' | 'slug'>[]).map(s => ({
          id: s.id,
          title: s.title,
          description: s.description ?? undefined,
          type: 'service' as const,
          url: `/services/${s.slug}`,
          relevance: this.calculateRelevance(query, s.title, s.description ?? undefined),
        })))
      }
    }

    // Search blog posts
    if (types.includes('blog')) {
      const { data: posts } = await this.supabase
        .from('blog_posts')
        .select('id, title, excerpt, slug')
        .or(`title.ilike.%${query}%,excerpt.ilike.%${query}%,content.ilike.%${query}%`)
        .limit(limit)

      if (posts) {
        results.push(...(posts as Pick<BlogPostRow, 'id' | 'title' | 'excerpt' | 'slug'>[]).map(p => ({
          id: p.id,
          title: p.title,
          description: p.excerpt ?? undefined,
          type: 'blog' as const,
          url: `/blog/${p.slug}`,
          relevance: this.calculateRelevance(query, p.title, p.excerpt ?? undefined),
        })))
      }
    }

    // Search team members
    if (types.includes('team')) {
      const { data: members } = await this.supabase
        .from('team_members')
        .select('id, name, role, slug')
        .or(`name.ilike.%${query}%,role.ilike.%${query}%,bio.ilike.%${query}%`)
        .limit(limit)

      if (members) {
        results.push(...(members as Pick<TeamRow, 'id' | 'name' | 'role' | 'slug'>[]).map(m => ({
          id: m.id,
          title: m.name,
          description: m.role,
          type: 'team' as const,
          url: `/team/${m.slug}`,
          relevance: this.calculateRelevance(query, m.name, m.role),
        })))
      }
    }

    // Sort by relevance and limit results
    return results
      .sort((a, b) => b.relevance - a.relevance)
      .slice(0, limit)
  }

  private calculateRelevance(query: string, title: string, description?: string): number {
    const queryLower = query.toLowerCase()
    const titleLower = title.toLowerCase()
    const descLower = description?.toLowerCase() || ''

    let score = 0

    // Exact match in title
    if (titleLower === queryLower) score += 100
    // Title starts with query
    else if (titleLower.startsWith(queryLower)) score += 50
    // Query appears in title
    else if (titleLower.includes(queryLower)) score += 25

    // Query appears in description
    if (descLower.includes(queryLower)) score += 10

    // Word boundary matches
    const titleWords = titleLower.split(/\s+/)
    const queryWords = queryLower.split(/\s+/)
    const matchingWords = queryWords.filter(qw => 
      titleWords.some(tw => tw.includes(qw))
    )
    score += matchingWords.length * 5

    return score
  }

  async getPopularSearches(limit: number = 5): Promise<string[]> {
    // This would typically be stored in a separate table tracking search analytics
    // For now, return some default popular searches
    return ['web development', 'mobile apps', 'design', 'consulting', 'AI']
  }
}

export const searchService = new SearchService()
