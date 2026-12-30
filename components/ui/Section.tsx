// components/ui/Section.tsx

import React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  id: string;
  /** Name shown in the header while this part of the page is being read */
  chapter: string;
  children: React.ReactNode;
  /** Surface the section sits on; its contents pick up the matching colours */
  tone?: 'deep' | 'field';
  className?: string;
  /** Turns off the default padding and width for full-bleed sections */
  bare?: boolean;
}

export function Section({ id, chapter, children, tone, className, bare = false }: SectionProps) {
  return (
    <section id={id} data-chapter={chapter} className={cn(tone, className)}>
      {bare ? children : <div className="wrap section-pad">{children}</div>}
    </section>
  );
}
