// Performance Monitoring System

export interface PerformanceMetric {
  name: string
  value: number
  timestamp: number
  metadata?: Record<string, any>
}

class PerformanceMonitor {
  private metrics: PerformanceMetric[] = []
  private observers: PerformanceObserver[] = []

  constructor() {
    if (typeof window !== 'undefined') {
      this.initWebVitals()
      this.initCustomMetrics()
    }
  }

  // Initialize Web Vitals monitoring
  private initWebVitals(): void {
    // Largest Contentful Paint (LCP)
    this.observeMetric('largest-contentful-paint', (entry) => {
      this.recordMetric('lcp', entry.startTime, {
        element: (entry as any).element?.tagName,
      })
    })

    // First Input Delay (FID)
    this.observeMetric('first-input', (entry) => {
      this.recordMetric('fid', (entry as any).processingStart - entry.startTime)
    })

    // Cumulative Layout Shift (CLS)
    let clsValue = 0
    this.observeMetric('layout-shift', (entry) => {
      if (!(entry as any).hadRecentInput) {
        clsValue += (entry as any).value
        this.recordMetric('cls', clsValue)
      }
    })

    // First Contentful Paint (FCP)
    this.observeMetric('paint', (entry) => {
      if (entry.name === 'first-contentful-paint') {
        this.recordMetric('fcp', entry.startTime)
      }
    })

    // Time to First Byte (TTFB)
    this.observeMetric('navigation', (entry) => {
      const navEntry = entry as PerformanceNavigationTiming
      this.recordMetric('ttfb', navEntry.responseStart - navEntry.requestStart)
    })
  }

  // Initialize custom performance observers
  private initCustomMetrics(): void {
    // Monitor long tasks
    this.observeMetric('longtask', (entry) => {
      this.recordMetric('longtask', entry.duration, {
        startTime: entry.startTime,
      })
    })

    // Monitor resource timing
    this.observeMetric('resource', (entry) => {
      const resourceEntry = entry as PerformanceResourceTiming
      if (resourceEntry.duration > 1000) {
        this.recordMetric('slow_resource', resourceEntry.duration, {
          name: resourceEntry.name,
          type: resourceEntry.initiatorType,
        })
      }
    })
  }

  // Observe a performance metric
  private observeMetric(type: string, callback: (entry: PerformanceEntry) => void): void {
    try {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          callback(entry)
        }
      })
      observer.observe({ type, buffered: true })
      this.observers.push(observer)
    } catch (error) {
      console.error(`Error observing ${type}:`, error)
    }
  }

  // Record a custom metric
  recordMetric(name: string, value: number, metadata?: Record<string, any>): void {
    const metric: PerformanceMetric = {
      name,
      value,
      timestamp: Date.now(),
      metadata,
    }

    this.metrics.push(metric)

    // Keep only last 100 metrics
    if (this.metrics.length > 100) {
      this.metrics.shift()
    }

    // Send to analytics
    this.sendToAnalytics(metric)
  }

  // Send metric to analytics
  private sendToAnalytics(metric: PerformanceMetric): void {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'performance_metric', {
        metric_name: metric.name,
        metric_value: metric.value,
        ...metric.metadata,
      })
    }
  }

  // Measure a custom operation
  measure<T>(name: string, operation: () => T, metadata?: Record<string, any>): T {
    const start = performance.now()
    const result = operation()
    const duration = performance.now() - start

    this.recordMetric(name, duration, metadata)

    return result
  }

  // Measure an async operation
  async measureAsync<T>(
    name: string,
    operation: () => Promise<T>,
    metadata?: Record<string, any>
  ): Promise<T> {
    const start = performance.now()
    const result = await operation()
    const duration = performance.now() - start

    this.recordMetric(name, duration, metadata)

    return result
  }

  // Get all recorded metrics
  getMetrics(): PerformanceMetric[] {
    return [...this.metrics]
  }

  // Get metrics by name
  getMetricsByName(name: string): PerformanceMetric[] {
    return this.metrics.filter((m) => m.name === name)
  }

  // Get average metric value
  getAverageMetric(name: string): number {
    const metrics = this.getMetricsByName(name)
    if (metrics.length === 0) return 0

    const sum = metrics.reduce((acc, m) => acc + m.value, 0)
    return sum / metrics.length
  }

  // Get percentile metric value
  getPercentileMetric(name: string, percentile: number): number {
    const metrics = this.getMetricsByName(name)
    if (metrics.length === 0) return 0

    const sorted = metrics.map((m) => m.value).sort((a, b) => a - b)
    const index = Math.ceil((percentile / 100) * sorted.length) - 1

    return sorted[index]
  }

  // Clear all metrics
  clearMetrics(): void {
    this.metrics = []
  }

  // Disconnect all observers
  disconnect(): void {
    this.observers.forEach((observer) => observer.disconnect())
    this.observers = []
  }
}

// Singleton instance
export const performanceMonitor = new PerformanceMonitor()
