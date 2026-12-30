// components/projects/ProjectsExplorer.tsx
'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { ProjectEntry, type ProjectEntryData } from './ProjectEntry';

interface ProjectsExplorerProps {
  projects: ProjectEntryData[];
}

const ALL = 'All';

/**
 * How each entry sits in the twelve-column grid while everything is shown. The pattern
 * repeats, so new projects keep getting a place.
 */
const LAYOUT: Array<{ cell: string; frame: string; text?: 'side' }> = [
  { cell: 'lg:col-span-7', frame: 'aspect-[8/5]' },
  { cell: 'lg:col-span-5 lg:mt-48', frame: 'aspect-[8/5] lg:aspect-[5/6] lg:[--zoom-amount:0]' },
  { cell: 'lg:col-span-12', frame: 'aspect-[8/5] lg:aspect-[21/9]', text: 'side' },
  { cell: 'lg:col-span-5 lg:mt-28', frame: 'aspect-[8/5] lg:aspect-square lg:[--zoom-amount:0]' },
  { cell: 'lg:col-span-7', frame: 'aspect-[8/5]' },
  { cell: 'lg:col-span-4', frame: 'aspect-[8/5] lg:aspect-[4/5] lg:[--zoom-amount:0]' },
  { cell: 'lg:col-span-4 lg:mt-20', frame: 'aspect-[8/5] lg:aspect-square lg:[--zoom-amount:0]' },
  { cell: 'lg:col-span-4 lg:mt-40', frame: 'aspect-[8/5] lg:aspect-[4/5]' },
  { cell: 'lg:col-span-6', frame: 'aspect-[8/5]' },
  { cell: 'lg:col-span-6 lg:mt-24', frame: 'aspect-[8/5]' },
];

export function ProjectsExplorer({ projects }: ProjectsExplorerProps) {
  const [selected, setSelected] = useState(ALL);
  const categories = [ALL, ...new Set(projects.map((project) => project.category))];
  const shown = selected === ALL ? projects : projects.filter((project) => project.category === selected);

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-x-5 gap-y-1">
        {categories.map((category) => {
          const count =
            category === ALL ? projects.length : projects.filter((project) => project.category === category).length;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              aria-pressed={selected === category}
              className="group py-2 text-[1.125rem] leading-none"
            >
              <span data-marked={selected === category} className="marker link -mx-1.5 px-1.5 pt-1.5 pb-1">
                {category}
              </span>
              <span className="ml-2.5 text-soft tabular-nums">{count}</span>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="sr-only">
        Showing {shown.length} of {projects.length} projects
      </p>

      <ul className="mt-12 grid gap-x-(--gutter) gap-y-16 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-y-28">
        {shown.map((project, index) => {
          const place = LAYOUT[index % LAYOUT.length];
          const full = selected === ALL;
          return (
            <li
              key={project.id}
              className={cn(
                // a full-width entry on wide screens is also one on tablets
                full ? place.cell : 'lg:col-span-6',
                full && place.text && 'md:col-span-2'
              )}
            >
              <ProjectEntry
                project={project}
                frame={full ? place.frame : undefined}
                text={full ? place.text : undefined}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
