// Custom analytics events tracking
export const analyticsEvents = {
  // Page view events
  pageView: (page: string, title?: string) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: title,
        page_location: page,
      })
    }
  },

  // User engagement events
  buttonClick: (buttonName: string, location: string) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'button_click', {
        button_name: buttonName,
        location,
      })
    }
  },

  formSubmit: (formName: string, success: boolean) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'form_submit', {
        form_name: formName,
        success,
      })
    }
  },

  // Navigation events
  navigationClick: (destination: string, source: string) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'navigation_click', {
        destination,
        source,
      })
    }
  },

  // Content engagement
  contentView: (contentType: string, contentId: string) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'content_view', {
        content_type: contentType,
        content_id: contentId,
      })
    }
  },

  // Search events
  search: (query: string, resultsCount: number) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'search', {
        search_term: query,
        results_count: resultsCount,
      })
    }
  },

  // Error tracking
  error: (errorName: string, errorMessage: string) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'error', {
        error_name: errorName,
        error_message: errorMessage,
      })
    }
  },
}

// Custom hook for analytics
export function useAnalytics() {
  return analyticsEvents
}
