'use client';

import React, { useEffect, useRef, useState } from 'react';

export interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: 'up' | 'scale';
  as?: 'div' | 'article' | 'section';
}

/**
 * Scroll-reveal leve usando IntersectionObserver nativo com fallback imediato
 * para SSR e prefers-reduced-motion.
 */
export function Reveal({
  children,
  className = '',
  delayMs = 0,
  variant = 'up',
  as: Component = 'div',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -32px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const classes = [
    'reveal-base',
    variant === 'scale' ? 'reveal-scale' : '',
    isVisible ? 'reveal-visible' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component
      ref={ref as React.RefObject<HTMLDivElement & HTMLElement>}
      style={{ transitionDelay: isVisible ? `${delayMs}ms` : '0ms' }}
      className={classes}
    >
      {children}
    </Component>
  );
}

export default Reveal;
