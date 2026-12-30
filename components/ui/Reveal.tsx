// components/ui/Reveal.tsx
'use client';

import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface RevealProps {
  children: React.ReactNode;
  /** "rise" for text blocks, "wipe" uncovers figures and images from left to right */
  kind?: 'rise' | 'wipe';
  /** Stagger delay in ms */
  delay?: number;
  className?: string;
}

/**
 * Plays once when the element scrolls into view. A CSS transition driven by an
 * IntersectionObserver; globals.css turns it off for prefers-reduced-motion and
 * leaves everything visible when scripting is unavailable.
 */
export function Reveal({ children, kind = 'rise', delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.classList.add('is-visible');
        observer.disconnect();
      },
      { threshold: 0, rootMargin: '0px 0px -7% 0px' }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={kind}
      className={cn('reveal', className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
