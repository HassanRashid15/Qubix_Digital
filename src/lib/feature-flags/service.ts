// Feature Flags System

export interface FeatureFlag {
  id: string
  name: string
  description: string
  enabled: boolean
  rolloutPercentage?: number // 0-100 for gradual rollout
  targetUsers?: string[] // User IDs that should have the feature
  targetRoles?: string[] // User roles that should have the feature
  startDate?: Date
  endDate?: Date
}

class FeatureFlagService {
  private flags: Record<string, FeatureFlag> = {
    // New features
    new_dashboard: {
      id: 'new_dashboard',
      name: 'New Dashboard Design',
      description: 'Updated dashboard with improved analytics',
      enabled: true,
      rolloutPercentage: 100,
    },
    advanced_search: {
      id: 'advanced_search',
      name: 'Advanced Search',
      description: 'Enhanced search with filters and sorting',
      enabled: true,
      rolloutPercentage: 50,
    },
    dark_mode: {
      id: 'dark_mode',
      name: 'Dark Mode',
      description: 'Dark theme support',
      enabled: true,
      rolloutPercentage: 100,
    },
    real_time_notifications: {
      id: 'real_time_notifications',
      name: 'Real-time Notifications',
      description: 'Instant notifications for updates',
      enabled: false,
      rolloutPercentage: 0,
    },
    export_reports: {
      id: 'export_reports',
      name: 'Export Reports',
      description: 'Export data as PDF or CSV',
      enabled: true,
      targetRoles: ['admin', 'premium'],
    },
    api_v2: {
      id: 'api_v2',
      name: 'API v2',
      description: 'New version of the API with improved performance',
      enabled: false,
      rolloutPercentage: 20,
    },
  }

  // Check if a feature is enabled for a given user
  isEnabled(flagId: string, userId?: string, userRole?: string): boolean {
    const flag = this.flags[flagId]
    if (!flag) {
      console.warn(`Feature flag "${flagId}" not found`)
      return false
    }

    // Check if flag is globally disabled
    if (!flag.enabled) {
      return false
    }

    // Check date constraints
    const now = new Date()
    if (flag.startDate && now < flag.startDate) {
      return false
    }
    if (flag.endDate && now > flag.endDate) {
      return false
    }

    // Check user-specific targeting
    if (userId && flag.targetUsers?.includes(userId)) {
      return true
    }

    // Check role-based targeting
    if (userRole && flag.targetRoles?.includes(userRole)) {
      return true
    }

    // Check rollout percentage
    if (flag.rolloutPercentage !== undefined) {
      if (flag.rolloutPercentage >= 100) {
        return true
      }
      if (flag.rolloutPercentage <= 0) {
        return false
      }

      // Use user ID for consistent assignment
      const hash = this.hashString(userId || 'anonymous')
      const percentage = hash % 100
      return percentage < flag.rolloutPercentage
    }

    return flag.enabled
  }

  // Simple hash function for consistent rollout
  private hashString(str: string): number {
    let hash = 0
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i)
      hash = (hash << 5) - hash + char
      hash = hash & hash // Convert to 32bit integer
    }
    return Math.abs(hash)
  }

  // Get all flags
  getAllFlags(): Record<string, FeatureFlag> {
    return { ...this.flags }
  }

  // Get a specific flag
  getFlag(flagId: string): FeatureFlag | undefined {
    return this.flags[flagId]
  }

  // Update a flag (for admin use)
  updateFlag(flagId: string, updates: Partial<FeatureFlag>): void {
    const flag = this.flags[flagId]
    if (flag) {
      this.flags[flagId] = { ...flag, ...updates }
    }
  }

  // Add a new flag
  addFlag(flag: FeatureFlag): void {
    this.flags[flag.id] = flag
  }

  // Remove a flag
  removeFlag(flagId: string): void {
    delete this.flags[flagId]
  }
}

// Singleton instance
export const featureFlagService = new FeatureFlagService()

// Server-side helper for Next.js
export function isFeatureEnabled(
  flagId: string,
  userId?: string,
  userRole?: string
): boolean {
  return featureFlagService.isEnabled(flagId, userId, userRole)
}

// Admin API helper
export async function getFeatureFlagsForAdmin() {
  return featureFlagService.getAllFlags()
}
