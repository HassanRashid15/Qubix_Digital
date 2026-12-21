'use client';

import { useEffect, useState, useRef } from 'react';
import { Code2 } from 'lucide-react';

interface PreloaderProps {
  onComplete?: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const hasCompletedRef = useRef(false);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + Math.random() * 15 + 5;
        
        if (newProgress >= 100 && !hasCompletedRef.current) {
          hasCompletedRef.current = true;
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
          }
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => {
              onComplete?.();
            }, 500);
          }, 200);
          return 100;
        }
        
        return Math.min(newProgress, 100);
      });
    }, 100);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-all duration-500 ${
        isExiting ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
      }`}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse delay-300" />
      </div>

      {/* Logo and animation */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Animated logo container */}
        <div className="relative mb-8">
          {/* Rotating rings */}
          <div className="absolute inset-0 w-24 h-24 -m-2">
            <div className="absolute inset-0 border-2 border-primary/20 rounded-full animate-spin" style={{ animationDuration: '3s' }} />
            <div className="absolute inset-2 border-2 border-primary/30 rounded-full animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
            <div className="absolute inset-4 border-2 border-primary/40 rounded-full animate-spin" style={{ animationDuration: '1.5s' }} />
          </div>
          
          {/* Logo */}
          <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center shadow-glow relative z-10">
            <Code2 className="w-10 h-10 text-primary-foreground animate-pulse" />
          </div>
        </div>

        {/* Brand name */}
        <h1 className="font-display text-2xl font-bold text-foreground mb-8">
          Orbix
        </h1>

        {/* Progress bar container */}
        <div className="w-48 h-1 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full gradient-primary transition-all duration-200 ease-out rounded-full"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        {/* Loading text */}
        <div className="mt-4 flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Loading</span>
          <div className="flex gap-1">
            <span className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
