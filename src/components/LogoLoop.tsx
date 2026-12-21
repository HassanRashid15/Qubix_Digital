'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';



export type LogoItem =

  | {

      node: React.ReactNode;

      href?: string;

      title?: string;

      ariaLabel?: string;

    }

  | {

      src: string;

      alt?: string;

      href?: string;

      title?: string;

      srcSet?: string;

      sizes?: string;

      width?: number;

      height?: number;

    };

// Type guard to check if item is a node item
export function isNodeItem(item: LogoItem): item is { node: React.ReactNode; href?: string; title?: string; ariaLabel?: string } {
  return 'node' in item;
}

// Type guard to check if item is an image item
export function isImageItem(item: LogoItem): item is { src: string; alt?: string; href?: string; title?: string; srcSet?: string; sizes?: string; width?: number; height?: number } {
  return 'src' in item;
}



export interface LogoLoopProps {

  logos: LogoItem[];

  speed?: number;

  direction?: 'left' | 'right' | 'up' | 'down';

  width?: number | string;

  logoHeight?: number;

  gap?: number;

  pauseOnHover?: boolean;

  hoverSpeed?: number;

  fadeOut?: boolean;

  fadeOutColor?: string;

  scaleOnHover?: boolean;

  renderItem?: (item: LogoItem, key: React.Key) => React.ReactNode;

  ariaLabel?: string;

  className?: string;

  style?: React.CSSProperties;

}



const SMOOTH_TAU = 0.25;

const MIN_COPIES = 2;

const COPY_HEADROOM = 1;



const cx = (...parts: Array<string | false | null | undefined>) =>

  parts.filter(Boolean).join(' ');



const useResizeObserver = (

  callback: () => void,

  elements: Array<React.RefObject<Element | null>>,

  dependencies: React.DependencyList

) => {

  useEffect(() => {

    let rafId: number | null = null;



    // Delay the first measurement by one rAF so the browser has fully laid out

    const delayedCallback = () => {

      if (rafId !== null) cancelAnimationFrame(rafId);

      rafId = requestAnimationFrame(() => {

        rafId = null;

        callback();

      });

    };



    if (!window.ResizeObserver) {

      window.addEventListener('resize', delayedCallback);

      delayedCallback();

      return () => {

        window.removeEventListener('resize', delayedCallback);

        if (rafId !== null) cancelAnimationFrame(rafId);

      };

    }



    const observers = elements.map((ref) => {

      if (!ref.current) return null;

      const observer = new ResizeObserver(callback);

      observer.observe(ref.current);

      return observer;

    });



    delayedCallback();



    return () => {

      if (rafId !== null) cancelAnimationFrame(rafId);

      observers.forEach((o) => o?.disconnect());

    };

  }, dependencies); // eslint-disable-line react-hooks/exhaustive-deps

};



const useImageLoader = (

  seqRef: React.RefObject<HTMLUListElement | null>,

  onLoad: () => void,

  dependencies: React.DependencyList

) => {

  useEffect(() => {

    const images = Array.from(seqRef.current?.querySelectorAll('img') ?? []);



    if (images.length === 0) {

      onLoad();

      return;

    }



    let remaining = images.length;

    const done = () => { if (--remaining === 0) onLoad(); };



    images.forEach((img) => {

      if ((img as HTMLImageElement).complete) {

        done();

      } else {

        img.addEventListener('load', done, { once: true });

        img.addEventListener('error', done, { once: true });

      }

    });



    return () => {

      images.forEach((img) => {

        img.removeEventListener('load', done);

        img.removeEventListener('error', done);

      });

    };

  }, dependencies); // eslint-disable-line react-hooks/exhaustive-deps

};



const useAnimationLoop = (

  trackRef: React.RefObject<HTMLDivElement | null>,

  targetVelocity: number,

  seqWidth: number,

  seqHeight: number,

  isHovered: boolean,

  hoverSpeed: number | undefined,

  isVertical: boolean

) => {

  const rafRef = useRef<number | null>(null);

  const lastTimestampRef = useRef<number | null>(null);

  const offsetRef = useRef(0);

  const velocityRef = useRef(0);



  useEffect(() => {

    const track = trackRef.current;

    if (!track) return;



    const prefersReduced =

      typeof window !== 'undefined' &&

      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;



    const seqSize = isVertical ? seqHeight : seqWidth;



    if (seqSize > 0) {

      offsetRef.current = ((offsetRef.current % seqSize) + seqSize) % seqSize;

      track.style.transform = isVertical

        ? `translate3d(0,${-offsetRef.current}px,0)`

        : `translate3d(${-offsetRef.current}px,0,0)`;

    }



    if (prefersReduced) {

      track.style.transform = 'translate3d(0,0,0)';

      return () => { lastTimestampRef.current = null; };

    }



    const animate = (timestamp: number) => {

      if (lastTimestampRef.current === null) lastTimestampRef.current = timestamp;

      const dt = Math.max(0, timestamp - lastTimestampRef.current) / 1000;

      lastTimestampRef.current = timestamp;



      const target = isHovered && hoverSpeed !== undefined ? hoverSpeed : targetVelocity;

      velocityRef.current += (target - velocityRef.current) * (1 - Math.exp(-dt / SMOOTH_TAU));



      if (seqSize > 0) {

        let next = offsetRef.current + velocityRef.current * dt;

        next = ((next % seqSize) + seqSize) % seqSize;

        offsetRef.current = next;

        track.style.transform = isVertical

          ? `translate3d(0,${-next}px,0)`

          : `translate3d(${-next}px,0,0)`;

      }



      rafRef.current = requestAnimationFrame(animate);

    };



    rafRef.current = requestAnimationFrame(animate);



    return () => {

      if (rafRef.current !== null) {

        cancelAnimationFrame(rafRef.current);

        rafRef.current = null;

      }

      lastTimestampRef.current = null;

    };

  }, [targetVelocity, seqWidth, seqHeight, isHovered, hoverSpeed, isVertical]);

};



export const LogoLoop = React.memo<LogoLoopProps>(

  ({

    logos,

    speed = 120,

    direction = 'left',

    width = '100%',

    logoHeight = 28,

    gap = 32,

    pauseOnHover,

    hoverSpeed,

    fadeOut = false,

    fadeOutColor,

    scaleOnHover = false,

    renderItem,

    ariaLabel = 'Partner logos',

    className,

    style,

  }) => {

    const containerRef = useRef<HTMLDivElement>(null);

    const trackRef = useRef<HTMLDivElement>(null);

    const seqRef = useRef<HTMLUListElement>(null);



    const [seqWidth, setSeqWidth] = useState(0);

    const [seqHeight, setSeqHeight] = useState(0);

    const [copyCount, setCopyCount] = useState(MIN_COPIES);

    const [isHovered, setIsHovered] = useState(false);



    const effectiveHoverSpeed = useMemo(() => {

      if (hoverSpeed !== undefined) return hoverSpeed;

      if (pauseOnHover === true) return 0;

      if (pauseOnHover === false) return undefined;

      return 0;

    }, [hoverSpeed, pauseOnHover]);



    const isVertical = direction === 'up' || direction === 'down';



    const targetVelocity = useMemo(() => {

      const mag = Math.abs(speed);

      const sign = isVertical

        ? (direction === 'up' ? 1 : -1)

        : (direction === 'left' ? 1 : -1);

      return mag * sign * (speed < 0 ? -1 : 1);

    }, [speed, direction, isVertical]);



    const updateDimensions = useCallback(() => {

      const cw = containerRef.current?.clientWidth ?? 0;

      const rect = seqRef.current?.getBoundingClientRect();

      const sw = rect?.width ?? 0;

      const sh = rect?.height ?? 0;



      if (isVertical) {

        const ph = containerRef.current?.parentElement?.clientHeight ?? 0;

        if (containerRef.current && ph > 0) {

          const h = Math.ceil(ph);

          if (containerRef.current.style.height !== `${h}px`)

            containerRef.current.style.height = `${h}px`;

        }

        if (sh > 0) {

          setSeqHeight(Math.ceil(sh));

          const vp = containerRef.current?.clientHeight ?? ph;

          setCopyCount(Math.max(MIN_COPIES, Math.ceil(vp / sh) + COPY_HEADROOM));

        }

      } else if (sw > 0) {

        setSeqWidth(Math.ceil(sw));

        setCopyCount(Math.max(MIN_COPIES, Math.ceil(cw / sw) + COPY_HEADROOM));

      }

    }, [isVertical]);



    useResizeObserver(updateDimensions, [containerRef, seqRef], [logos, gap, logoHeight, isVertical]);

    useImageLoader(seqRef, updateDimensions, [logos, gap, logoHeight, isVertical]);

    useAnimationLoop(trackRef, targetVelocity, seqWidth, seqHeight, isHovered, effectiveHoverSpeed, isVertical);



    const handleMouseEnter = useCallback(() => {

      if (effectiveHoverSpeed !== undefined) setIsHovered(true);

    }, [effectiveHoverSpeed]);



    const handleMouseLeave = useCallback(() => {

      if (effectiveHoverSpeed !== undefined) setIsHovered(false);

    }, [effectiveHoverSpeed]);



    const renderLogoItem = useCallback(

      (item: LogoItem, key: React.Key) => {

        const liStyle: React.CSSProperties = isVertical

          ? { flexShrink: 0, marginBottom: gap }

          : { flexShrink: 0, marginRight: gap };



        if (renderItem) {

          return (

            <li key={key} role="listitem" style={liStyle}>

              {renderItem(item, key)}

            </li>

          );

        }



        const content = isNodeItem(item) ? (

          <span style={{ display: 'inline-flex', alignItems: 'center' }}>

            {item.node}

          </span>

        ) : (

          <img

            style={{ height: logoHeight, width: 'auto', maxHeight: logoHeight, display: 'block', objectFit: 'contain', userSelect: 'none' }}

            src={item.src}

            srcSet={item.srcSet}

            sizes={item.sizes}

            width={item.width}

            height={item.height ?? logoHeight}

            alt={item.alt ?? ''}

            title={item.title}

            loading="eager"

            decoding="async"

            draggable={false}

          />

        );



        let itemAriaLabel: string;
        if (isNodeItem(item)) {
          itemAriaLabel = item.ariaLabel ?? item.title ?? '';
        } else {
          itemAriaLabel = item.title ?? item.alt ?? '';
        }



        const inner = item.href ? (

          <a

            className="inline-flex items-center no-underline rounded hover:opacity-80 transition-opacity focus-visible:outline focus-visible:outline-current focus-visible:outline-offset-2"

            href={item.href}

            aria-label={itemAriaLabel || 'logo link'}

            target="_blank"

            rel="noreferrer noopener"

          >

            {content}

          </a>

        ) : content;



        return (

          <li key={key} role="listitem" style={liStyle}>

            {itemAriaLabel ? (

              <Tooltip>

                <TooltipTrigger asChild>

                  <span className="inline-flex cursor-default outline-none">{inner}</span>

                </TooltipTrigger>

                <TooltipContent side="top" className="font-medium">

                  {itemAriaLabel}

                </TooltipContent>

              </Tooltip>

            ) : (

              inner

            )}

          </li>

        );

      },

      [isVertical, gap, logoHeight, scaleOnHover, renderItem]

    );



    const logoLists = useMemo(

      () =>

        Array.from({ length: copyCount }, (_, copyIndex) => (

          <ul

            key={`copy-${copyIndex}`}

            role="list"

            aria-hidden={copyIndex > 0}

            ref={copyIndex === 0 ? seqRef : undefined}

            style={{ display: 'flex', alignItems: 'center', listStyle: 'none', margin: 0, padding: 0, flexShrink: 0, ...(isVertical ? { flexDirection: 'column' } : {}) }}

          >

            {logos.map((item, i) => renderLogoItem(item, `${copyIndex}-${i}`))}

          </ul>

        )),

      [copyCount, logos, renderLogoItem, isVertical]

    );



    const fadeStyle = (edge: 'left' | 'right' | 'top' | 'bottom'): React.CSSProperties => {

      const color = fadeOutColor ?? 'var(--logoloop-fade-auto, #fff)';

      const dir = { left: 'to right', right: 'to left', top: 'to bottom', bottom: 'to top' }[edge];

      const size = 'clamp(16px, 5%, 64px)';

      const base: React.CSSProperties = {

        pointerEvents: 'none',

        position: 'absolute',

        zIndex: 10,

        background: `linear-gradient(${dir}, ${color} 0%, transparent 100%)`,

      };

      if (edge === 'left') return { ...base, top: 0, left: 0, bottom: 0, width: size };

      if (edge === 'right') return { ...base, top: 0, right: 0, bottom: 0, width: size };

      if (edge === 'top') return { ...base, left: 0, top: 0, right: 0, height: size };

      return { ...base, left: 0, bottom: 0, right: 0, height: size };

    };



    const containerStyle: React.CSSProperties = {

      position: 'relative',

      // Clip only the scrolling axis; keep vertical padding so logos aren't cropped
      overflow: 'hidden',

      width: typeof width === 'number' ? `${width}px` : width,

      paddingTop: isVertical ? 0 : Math.ceil(logoHeight * 0.15),

      paddingBottom: isVertical ? 0 : Math.ceil(logoHeight * 0.15),

      boxSizing: 'content-box',

      ...style,

    };



    return (
      <TooltipProvider delayDuration={200}>
        <div
          ref={containerRef}
          className={className}
          style={containerStyle}
          role="region"
          aria-label={ariaLabel}
        >
          {fadeOut && (
            <>
              {isVertical ? (
                <>
                  <div aria-hidden style={fadeStyle('top')} />
                  <div aria-hidden style={fadeStyle('bottom')} />
                </>
              ) : (
                <>
                  <div aria-hidden style={fadeStyle('left')} />
                  <div aria-hidden style={fadeStyle('right')} />
                </>
              )}
            </>
          )}

          <div
            ref={trackRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
              display: 'flex',
              flexDirection: isVertical ? 'column' : 'row',
              width: isVertical ? '100%' : 'max-content',
              height: isVertical ? 'max-content' : undefined,
              willChange: 'transform',
              userSelect: 'none',
              position: 'relative',
              zIndex: 0,
            }}
          >
            {logoLists}
          </div>
        </div>
      </TooltipProvider>
    );

  }

);



LogoLoop.displayName = 'LogoLoop';

export default LogoLoop;

