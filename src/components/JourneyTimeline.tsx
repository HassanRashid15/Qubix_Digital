'use client';

import { useEffect, useRef, useState } from 'react';

const PATH_D =
  "M 300 10 " +
  "C 300 90, 60 90, 60 170 " +
  "C 60 250, 300 300, 300 340 " +
  "C 300 390, 540 390, 540 430 " +
  "C 540 470, 300 520, 300 560 " +
  "C 300 610, 60 610, 60 680 " +
  "C 60 750, 300 800, 300 840 " +
  "C 300 890, 540 890, 540 940 " +
  "C 540 990, 300 1040, 300 1080 " +
  "C 300 1130, 60 1130, 60 1190 " +
  "C 60 1260, 300 1310, 300 1350 " +
  "C 300 1395, 540 1395, 540 1435 " +
  "C 540 1470, 300 1490, 300 1510";

const SVG_W = 600;
const SVG_H = 1510;

interface Milestone {
  year: string;
  title: string;
  description: string;
  cx: number;
  cy: number;
  side: 'left' | 'right';
}

const milestones: Milestone[] = [
  {
    year: '2018',
    title: 'Founded',
    description: 'Started with a vision to craft exceptional digital experiences for ambitious businesses.',
    cx: 60, cy: 170, side: 'left',
  },
  {
    year: '2019',
    title: 'First Major Client',
    description: 'Partnered with a Fortune 500 company for their complete digital transformation.',
    cx: 540, cy: 430, side: 'right',
  },
  {
    year: '2020',
    title: 'Remote-First',
    description: 'Embraced distributed work and expanded our team across 8 countries worldwide.',
    cx: 60, cy: 680, side: 'left',
  },
  {
    year: '2021',
    title: '50+ Projects',
    description: 'Celebrated delivering over 50 successful projects to clients across every industry.',
    cx: 540, cy: 940, side: 'right',
  },
  {
    year: '2022',
    title: 'Award Winning',
    description: 'Recognized as a top web development agency by three independent industry bodies.',
    cx: 60, cy: 1190, side: 'left',
  },
  {
    year: '2023',
    title: 'Global Reach',
    description: 'Now serving clients across 20+ countries with an ever-growing world-class team.',
    cx: 540, cy: 1435, side: 'right',
  },
];

const JourneyTimeline = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [pathLength, setPathLength] = useState(4000);
  const [dashOffset, setDashOffset] = useState(4000);

  useEffect(() => {
    if (pathRef.current) {
      const len = pathRef.current.getTotalLength();
      setPathLength(len);
      setDashOffset(len);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const scrolled = window.scrollY - sectionTop + window.innerHeight * 0.25;
      const sectionScrollable = sectionRef.current.offsetHeight * 0.8;
      const rate = pathLength / sectionScrollable;
      const newOffset = Math.max(0, pathLength - Math.max(0, scrolled) * rate);
      setDashOffset(newOffset);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathLength]);

  const drawProgress = pathLength > 0 ? 1 - dashOffset / pathLength : 0;

  return (
    <div ref={sectionRef} className="relative max-w-2xl mx-auto">
      {/* Aspect-ratio box — preserves SVG proportions */}
      <div style={{ position: 'relative', paddingTop: `${(SVG_H / SVG_W) * 100}%` }}>

        {/* SVG canvas */}
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="absolute inset-0 w-full h-full overflow-visible"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background (dim) path */}
          <path
            d={PATH_D}
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Animated drawing path */}
          <path
            ref={pathRef}
            d={PATH_D}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={pathLength}
            strokeDashoffset={dashOffset}
            style={{ filter: 'url(#glow)' }}
          />

          {/* Peak dots */}
          {milestones.map((m, i) => {
            const threshold = (i + 0.5) / milestones.length;
            const isActive = drawProgress >= threshold;
            return (
              <g key={m.year}>
                {/* Outer ring when active */}
                {isActive && (
                  <circle
                    cx={m.cx}
                    cy={m.cy}
                    r={18}
                    fill="hsl(var(--primary) / 0.15)"
                    style={{ filter: 'url(#glow)' }}
                  />
                )}
                <circle
                  cx={m.cx}
                  cy={m.cy}
                  r={isActive ? 9 : 6}
                  fill={isActive ? 'hsl(var(--primary))' : 'hsl(var(--border))'}
                  style={{ transition: 'r 0.3s ease, fill 0.3s ease' }}
                />
              </g>
            );
          })}
        </svg>

        {/* Milestone cards — absolutely positioned over the SVG */}
        {milestones.map((m, i) => {
          const threshold = (i + 0.5) / milestones.length;
          const isActive = drawProgress >= threshold;
          const topPct = (m.cy / SVG_H) * 100;

          return (
            <div
              key={m.year}
              className="absolute"
              style={{
                top: `${topPct}%`,
                transform: 'translateY(-50%)',
                ...(m.side === 'left' ? { left: 0, width: '43%' } : { right: 0, width: '43%' }),
              }}
            >
              <div
                className={`
                  rounded-xl border p-4 transition-all duration-500
                  ${isActive
                    ? 'bg-card border-primary/30 shadow-[0_0_20px_hsl(var(--primary)/0.15)] opacity-100 translate-y-0'
                    : 'bg-card/40 border-border opacity-40 translate-y-1'
                  }
                  ${m.side === 'right' ? 'text-left' : 'text-right'}
                `}
              >
                <span
                  className={`
                    inline-block px-2 py-0.5 rounded-full text-xs font-bold mb-2 transition-colors duration-300
                    ${isActive ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground'}
                  `}
                >
                  {m.year}
                </span>
                <h3 className="font-display text-xs sm:text-sm font-semibold text-foreground mb-1 leading-tight">
                  {m.title}
                </h3>
                <p className="text-[10px] sm:text-xs text-muted-foreground leading-relaxed hidden sm:block">
                  {m.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default JourneyTimeline;
