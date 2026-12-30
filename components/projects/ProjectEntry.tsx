// components/projects/ProjectEntry.tsx

import React, { ViewTransition } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export interface ProjectEntryData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  /** Rendered on the server, because covers are read from the file system */
  cover: React.ReactNode;
}

interface ProjectEntryProps {
  project: ProjectEntryData;
  /** Tailwind classes that shape the picture, e.g. its aspect ratio */
  frame?: string;
  /** "side" sets the text next to the title on wide screens, for full-width entries */
  text?: 'below' | 'side';
  className?: string;
}

/**
 * One project on a listing page. Screenshots come from ten different interfaces, so they
 * are toned down to grey until someone points at them; touch screens always get colour.
 */
export function ProjectEntry({ project, frame = 'aspect-[8/5]', text = 'below', className }: ProjectEntryProps) {
  return (
    <article className={className}>
      <Link href={`/projects/${project.id}`} className="group block">
        <ViewTransition name={`project-${project.id}`}>
          <div
            className={cn(
              'relative overflow-hidden transition-[filter] duration-500 ease-out-quint [@media(hover:hover)]:grayscale [@media(hover:hover)]:group-hover:grayscale-0 group-focus-visible:grayscale-0',
              frame
            )}
          >
            {project.cover}
          </div>
        </ViewTransition>
        <div className={cn('mt-4', text === 'side' && 'split-grid gap-y-1.5')}>
          <div>
            <h2 className="type-item">
              <span className="marker -ml-1 px-1 [--marker-height:92%]">{project.title}</span>
            </h2>
            <p className="mt-1 text-soft">{project.subtitle}</p>
          </div>
          <p className={cn('max-w-[36em]', text === 'below' && 'mt-3')}>{project.description}</p>
        </div>
      </Link>
    </article>
  );
}
