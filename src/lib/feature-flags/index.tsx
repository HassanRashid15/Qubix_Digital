import React from 'react'
import { useFeatureFlag } from './hooks'
import { featureFlagService, isFeatureEnabled, getFeatureFlagsForAdmin, type FeatureFlag } from './service'

// Re-export everything
export { featureFlagService, isFeatureEnabled, getFeatureFlagsForAdmin, type FeatureFlag }
export { useFeatureFlag }

// Component wrapper for feature flags
export function FeatureFlagWrapper({
  flagId,
  userId,
  userRole,
  children,
  fallback = null,
}: {
  flagId: string
  userId?: string
  userRole?: string
  children: React.ReactNode
  fallback?: React.ReactNode
}) {
  const { isEnabled } = useFeatureFlag(flagId, userId, userRole)

  if (isEnabled) {
    return <>{children}</>
  }

  return <>{fallback}</>
}
