import React, { useCallback } from 'react'
import { performanceMonitor } from './monitor'

// React hook for performance monitoring
export function usePerformance() {
  const measure = useCallback(
    function <T>(name: string, operation: () => T, metadata?: Record<string, any>) {
      return performanceMonitor.measure(name, operation, metadata)
    },
    []
  )

  const measureAsync = useCallback(
    async function <T>(name: string, operation: () => Promise<T>, metadata?: Record<string, any>) {
      return performanceMonitor.measureAsync(name, operation, metadata)
    },
    []
  )

  return {
    measure,
    measureAsync,
    getMetrics: () => performanceMonitor.getMetrics(),
    getAverageMetric: (name: string) => performanceMonitor.getAverageMetric(name),
    getPercentileMetric: (name: string, percentile: number) =>
      performanceMonitor.getPercentileMetric(name, percentile),
  }
}

// Custom hook for measuring render time
export function useRenderTime(componentName: string) {
  const { measure } = usePerformance()

  React.useEffect(() => {
    return () => {
      measure('render_time', () => {}, { component: componentName })
    }
  }, [measure, componentName])
}
