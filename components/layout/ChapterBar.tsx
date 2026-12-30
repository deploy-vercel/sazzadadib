// components/layout/ChapterBar.tsx

import React from 'react';
import { cn } from '@/lib/utils';
import type { Chapter } from './useChapters';

interface ChapterBarProps {
  barRef: React.RefObject<HTMLDivElement | null>;
  chapters: Chapter[];
  current: number;
  className?: string;
}

/**
 * The page as a segmented track along the bottom of the header, like the chapters of a
 * video. Each segment is as long as its section, fills up while it is being read, and
 * links to it.
 */
export function ChapterBar({ barRef, chapters, current, className }: ChapterBarProps) {
  if (chapters.length < 2) return <div ref={barRef} hidden />;

  return (
    <nav aria-label="Sections of this page" className={className}>
      <div ref={barRef}>
        <ol className="flex gap-0.5">
          {chapters.map((chapter, index) => (
            <li
              key={chapter.id}
              className="min-w-0 basis-0"
              style={{ flexGrow: Math.max(0.01, chapter.end - chapter.start) }}
            >
              <a
                href={`#${chapter.id}`}
                aria-current={index === current ? 'location' : undefined}
                className="group relative block pb-3 max-nav:pointer-events-none"
              >
                <span className="block h-[3px] bg-line transition-[height] duration-200 group-hover:h-1.5">
                  <span
                    className="block h-full origin-left bg-now"
                    style={{
                      transform: `scaleX(clamp(0, (var(--p, 0) - ${chapter.start}) / ${Math.max(
                        0.0001,
                        chapter.end - chapter.start
                      )}, 1))`,
                    }}
                  />
                </span>
                <span
                  className={cn(
                    'type-note pointer-events-none absolute top-2.5 bg-ink px-2 pt-1.5 pb-1 leading-none whitespace-nowrap text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100',
                    index > chapters.length / 2 ? 'right-0' : 'left-0'
                  )}
                >
                  {chapter.label}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
