'use client';

import { useState, useEffect, RefObject } from 'react';

export const useScrollProgress = (containerRef: RefObject<HTMLElement | null>) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementHeight = rect.height;
      
      // Calculate how much of the element is visible
      const elementTop = rect.top;
      const elementBottom = rect.bottom;
      
      // Start animation when element enters viewport
      const startPoint = windowHeight * 0.8;
      // End animation when element leaves viewport
      const endPoint = -elementHeight * 0.2;
      
      if (elementTop > startPoint) {
        setProgress(0);
      } else if (elementTop < endPoint) {
        setProgress(100);
      } else {
        const totalDistance = startPoint - endPoint;
        const currentDistance = startPoint - elementTop;
        const calculatedProgress = (currentDistance / totalDistance) * 100;
        setProgress(Math.min(100, Math.max(0, calculatedProgress)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [containerRef]);

  return progress;
};
