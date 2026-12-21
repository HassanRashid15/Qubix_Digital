'use client';

import { useEffect, useRef } from 'react';

interface LogoItem {
  name: string;
  icon?: React.ReactNode;
  image?: string;
}

interface LogoMarqueeProps {
  items: LogoItem[];
  speed?: number;
  className?: string;
  imageSize?: number;
}

const LogoMarquee = ({ items, speed = 30, className = '', imageSize = 48 }: LogoMarqueeProps) => {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const duration = items.length * speed;
    marquee.style.setProperty('--marquee-duration', `${duration}s`);
  }, [items.length, speed]);

  // Double the items for seamless loop
  const duplicatedItems = [...items, ...items];

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Left shadow overlay */}
      <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      
      {/* Right shadow overlay */}
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
      
      {/* Marquee container */}
      <div 
        ref={marqueeRef}
        className="flex w-max animate-marquee"
        style={{
          animationDuration: 'var(--marquee-duration, 30s)',
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
        }}
      >
        {duplicatedItems.map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            className="flex-shrink-0 flex items-center justify-center px-6 sm:px-10"
          >
            {item.image ? (
              <div className="flex items-center justify-center p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors">
                <img 
                  src={item.image} 
                  alt={item.name}
                  style={{ width: imageSize, height: imageSize }}
                  className="object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ) : item.icon ? (
              <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                <span className="w-8 h-8 flex items-center justify-center">
                  {item.icon}
                </span>
                <span className="font-display font-semibold text-lg whitespace-nowrap">
                  {item.name}
                </span>
              </div>
            ) : (
              <span className="font-display font-semibold text-xl text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap">
                {item.name}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoMarquee;
