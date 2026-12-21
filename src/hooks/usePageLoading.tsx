'use client';

import { useState, useEffect } from 'react';

interface UsePageLoadingOptions {
  minLoadTime?: number;
  simulateLoad?: boolean;
}

export const usePageLoading = (options: UsePageLoadingOptions = {}) => {
  const { minLoadTime = 800, simulateLoad = true } = options;
  const [isLoading, setIsLoading] = useState(simulateLoad);

  useEffect(() => {
    if (!simulateLoad) return;

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, minLoadTime);

    return () => clearTimeout(timer);
  }, [minLoadTime, simulateLoad]);

  return { isLoading, setIsLoading };
};
