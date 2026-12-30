// components/home/ProjectIndex.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface Entry {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  cover: React.ReactNode;
}

/**
 * A list of names with one large preview beside it. Pointing at a name, or reaching it
 * with the keyboard, uncovers its picture; on narrow screens each name carries its own.
 */
export function ProjectIndex({ entries }: { entries: Entry[] }) {
  const [active, setActive] = useState(0);

  return (
    <ol className="relative grid gap-x-6 gap-y-14 md:grid-cols-2 lg:block lg:min-h-[calc(27vw+9rem)]">
      {entries.map((entry, index) => {
        const isActive = index === active;
        return (
          <li key={entry.id}>
            <Link
              href={`/projects/${entry.id}`}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className="group flex flex-col gap-4 lg:block lg:w-[calc(var(--split)-2rem)] lg:py-3"
            >
              <span className="order-2 block">
                <span
                  data-marked={isActive}
                  className="type-title marker -ml-1.5 px-1.5 text-[clamp(2.4rem,5vw,6rem)]! leading-[1.02]! [--marker-height:86%] max-lg:bg-none max-lg:text-ink!"
                >
                  {entry.title}
                </span>
                <span
                  className={cn('type-lead mt-1 block transition-colors duration-300', isActive ? 'text-ink' : 'text-soft')}
                >
                  {entry.subtitle}
                </span>
              </span>
              <span
                data-active={isActive}
                className={cn(
                  'order-1 block lg:absolute lg:top-4 lg:right-0 lg:w-[calc(100%-var(--split)-var(--gutter)*0.12-1.5rem)]',
                  isActive ? 'z-[1]' : 'lg:invisible lg:[transition:visibility_0s_0.6s]'
                )}
              >
                <span
                  className={cn(
                    'relative block aspect-[8/5] overflow-hidden',
                    isActive
                      ? 'lg:[clip-path:inset(0)] lg:[transition:clip-path_0.7s_var(--ease-out-quint)]'
                      : 'lg:[clip-path:inset(0_100%_0_0)] lg:[transition:clip-path_0s_0.6s]'
                  )}
                >
                  {entry.cover}
                </span>
                <span
                  className={cn(
                    'mt-4 hidden max-w-[34em] text-soft transition-opacity duration-300 lg:block',
                    !isActive && 'opacity-0'
                  )}
                >
                  {entry.description}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
