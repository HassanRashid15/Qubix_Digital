// A/B Testing Framework

export interface Experiment {
  id: string
  name: string
  variants: Array<{
    id: string
    name: string
    weight: number // 0-1, should sum to 1 across all variants
  }>
  startDate?: Date
  endDate?: Date
  isActive: boolean
}

export interface UserAssignment {
  experimentId: string
  variantId: string
  assignedAt: Date
}

class ABTestingService {
  private assignments: Map<string, UserAssignment> = new Map()
  private storageKey = 'ab_test_assignments'

  constructor() {
    this.loadAssignments()
  }

  // Define experiments
  private experiments: Record<string, Experiment> = {
    homepage_hero_cta: {
      id: 'homepage_hero_cta',
      name: 'Homepage Hero CTA Button',
      variants: [
        { id: 'control', name: 'Current Design', weight: 0.5 },
        { id: 'variant_a', name: 'Larger Button', weight: 0.25 },
        { id: 'variant_b', name: 'Different Color', weight: 0.25 },
      ],
      isActive: true,
    },
    pricing_page_layout: {
      id: 'pricing_page_layout',
      name: 'Pricing Page Layout',
      variants: [
        { id: 'control', name: 'Current Layout', weight: 0.5 },
        { id: 'variant_a', name: 'Cards Layout', weight: 0.5 },
      ],
      isActive: true,
    },
  }

  // Get user's assigned variant for an experiment
  getVariant(experimentId: string): string | null {
    const experiment = this.experiments[experimentId]
    if (!experiment || !experiment.isActive) {
      return null
    }

    // Check if user already has an assignment
    const existingAssignment = this.assignments.get(experimentId)
    if (existingAssignment) {
      return existingAssignment.variantId
    }

    // Assign new variant based on weights
    const variantId = this.assignVariant(experiment.variants)
    if (variantId) {
      this.saveAssignment(experimentId, variantId)
    }

    return variantId
  }

  // Assign variant based on weights
  private assignVariant(variants: Experiment['variants']): string | null {
    const random = Math.random()
    let cumulativeWeight = 0

    for (const variant of variants) {
      cumulativeWeight += variant.weight
      if (random <= cumulativeWeight) {
        return variant.id
      }
    }

    return variants[0]?.id || null
  }

  // Save assignment to storage
  private saveAssignment(experimentId: string, variantId: string): void {
    const assignment: UserAssignment = {
      experimentId,
      variantId,
      assignedAt: new Date(),
    }

    this.assignments.set(experimentId, assignment)
    this.persistAssignments()
  }

  // Load assignments from localStorage
  private loadAssignments(): void {
    if (typeof window === 'undefined') return

    try {
      const stored = localStorage.getItem(this.storageKey)
      if (stored) {
        const parsed = JSON.parse(stored)
        Object.entries(parsed).forEach(([key, value]) => {
          this.assignments.set(key, value as UserAssignment)
        })
      }
    } catch (error) {
      console.error('Error loading A/B test assignments:', error)
    }
  }

  // Persist assignments to localStorage
  private persistAssignments(): void {
    if (typeof window === 'undefined') return

    try {
      const serialized = Object.fromEntries(this.assignments)
      localStorage.setItem(this.storageKey, JSON.stringify(serialized))
    } catch (error) {
      console.error('Error persisting A/B test assignments:', error)
    }
  }

  // Track conversion event
  trackConversion(experimentId: string, variantId: string): void {
    // Send to analytics
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'conversion', {
        experiment_id: experimentId,
        variant_id: variantId,
      })
    }
  }

  // Reset all assignments (for testing)
  resetAssignments(): void {
    this.assignments.clear()
    if (typeof window !== 'undefined') {
      localStorage.removeItem(this.storageKey)
    }
  }

  // Get all active experiments
  getActiveExperiments(): Experiment[] {
    return Object.values(this.experiments).filter((exp) => exp.isActive)
  }
}

// Singleton instance
export const abTestingService = new ABTestingService()

// React hook for A/B testing
export function useABTest(experimentId: string) {
  const variant = abTestingService.getVariant(experimentId)

  return {
    variant,
    isControl: variant === 'control',
    trackConversion: () => {
      if (variant) {
        abTestingService.trackConversion(experimentId, variant)
      }
    },
  }
}

// Component wrapper for A/B testing
export function ABTestVariant({
  experimentId,
  variantId,
  children,
}: {
  experimentId: string
  variantId: string
  children: React.ReactNode
}) {
  const { variant } = useABTest(experimentId)

  if (variant === variantId) {
    return <>{children}</>
  }

  return null
}
