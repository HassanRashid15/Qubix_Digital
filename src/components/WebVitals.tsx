'use client';

import { useReportWebVitals } from 'next/web-vitals';

export function WebVitals() {
  useReportWebVitals((metric) => {
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log(metric);
    }

    // Send to analytics service
    // Example: sendToAnalytics(metric)
    
    // You can send to various analytics services:
    // - Google Analytics
    // - Vercel Analytics
    // - Custom analytics endpoint
    
    const { name, delta, id, rating } = metric;
    
    // Example: Send to custom endpoint
    // fetch('/api/analytics/web-vitals', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ name, delta, id, rating }),
    // });
  });

  return null;
}
