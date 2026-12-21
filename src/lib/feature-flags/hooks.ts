import React from 'react'
import { featureFlagService } from './service'

// React hook for feature flags
export function useFeatureFlag(
  flagId: string,
  userId?: string,
  userRole?: string
) {
  const isEnabled = featureFlagService.isEnabled(flagId, userId, userRole)

  return {
    isEnabled,
    flag: featureFlagService.getFlag(flagId),
  }
}
