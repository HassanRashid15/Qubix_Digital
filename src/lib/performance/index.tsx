import React from 'react'
import { usePerformance, useRenderTime } from './hooks'
import { performanceMonitor, type PerformanceMetric } from './monitor'

// Re-export everything
export { performanceMonitor, type PerformanceMetric }
export { usePerformance, useRenderTime }

// Higher-order component for performance monitoring
export function withPerformanceMonitoring<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  componentName: string
) {
  return function PerformanceMonitoredComponent(props: P) {
    const { measure } = usePerformance()

    React.useEffect(() => {
      measure('component_mount', () => {}, { component: componentName })
    }, [measure, componentName])

    return <WrappedComponent {...props} />
  }
}
