// components/timeline/TrackView.tsx
'use client';

import React, { useState } from 'react';
import { SmartLink } from '@/components/ui/SmartLink';
import type { AxisSpan, CareerAxis } from '@/lib/career';
import { formatMonth, formatSpan } from '@/lib/time';
import { cn } from '@/lib/utils';

interface TrackViewProps {
  /** The same career on two time scales */
  views: Array<{ label: string; axis: CareerAxis }>;
}

const percent = (value: number) => `${value * 100}%`;

/** Spans slide and stretch when the scale changes, so the eye can follow each one */
const glide = 'transition-[left,right,width] duration-700 ease-out-quint';

function Track({ item, axisLabel }: { item: AxisSpan; axisLabel: string }) {
  const current = !item.end;
  // A label that starts late would run off the edge, so it is set from the right instead
  const late = item.from > 0.45;
  const length = percent(item.to - item.from);
  const place = {
    '--f0': item.from,
    '--f1': item.to,
    left: percent(item.from),
    // current roles run past the edge of the page
    width: current ? `calc(${length} + var(--gutter))` : length,
  } as React.CSSProperties;
  return (
    <li className="relative pt-7">
      <SmartLink
        href={item.href}
        className={cn('group absolute top-0 flex items-baseline gap-2 whitespace-nowrap', glide)}
        style={late ? { right: 0 } : { left: percent(item.from) }}
      >
        <span className="marker font-[560]">{item.title}</span>
        <span className="hidden text-soft sm:inline">{item.detail}</span>
        <span className="sr-only">
          , {axisLabel}, {formatSpan(item.start, item.end)}
        </span>
      </SmartLink>
      <span className="block h-9" aria-hidden>
        <span
          className={cn('axis-bar absolute bottom-0 h-9', glide, current ? 'bg-now' : 'bg-well')}
          style={place}
        />
        <span
          className={cn(
            'axis-item type-note absolute bottom-0 hidden h-9 items-center overflow-hidden px-3 pt-0.5 leading-none whitespace-nowrap sm:flex',
            glide,
            current ? 'text-on-now' : 'text-soft'
          )}
          style={place}
        >
          {current ? `since ${formatMonth(item.start)}` : formatSpan(item.start, item.end)}
        </span>
      </span>
    </li>
  );
}

/** The whole career as tracks in an editor, with a switch between two time scales. */
export function TrackView({ views }: TrackViewProps) {
  const [selected, setSelected] = useState(0);
  const { axis } = views[selected];
  const years = views[0].axis.years;

  return (
    <div>
      <div role="group" aria-label="Time scale" className="mb-10 flex flex-wrap gap-x-6 gap-y-2">
        {views.map((view, index) => (
          <button
            key={view.label}
            type="button"
            onClick={() => setSelected(index)}
            aria-pressed={index === selected}
            data-marked={index === selected}
            className="marker link -ml-1.5 px-1.5 pt-1.5 pb-1 leading-none"
          >
            {view.label}
          </button>
        ))}
      </div>

      <div className="axis relative">
        <span className="axis-playhead absolute inset-y-0 z-10 w-0.5 bg-ink" aria-hidden />
        <div className="relative h-8" aria-hidden>
          {years.map(({ year }) => {
            const at = axis.years.find((entry) => entry.year === year)?.at;
            return (
              <span
                key={year}
                className={cn(
                  'type-note absolute top-0 h-2 border-l border-edge pl-1.5 leading-none text-soft tabular-nums transition-[left,opacity] duration-700 ease-out-quint',
                  at === undefined && 'opacity-0'
                )}
                style={{ left: percent(at ?? 0) }}
              >
                {year}
              </span>
            );
          })}
        </div>

        <ul className="grid gap-5">
          <Track item={axis.study} axisLabel="study" />
          {axis.roles.map((role) => (
            <Track key={role.id} item={role} axisLabel="work" />
          ))}
        </ul>

        {/* One line per paper, each ending at the day it was posted */}
        <ul className="mt-9 border-t border-line pt-3">
          {axis.papers.map((paper) => (
            <li
              key={paper.id}
              className="axis-item relative h-8"
              style={{ '--f0': paper.at } as React.CSSProperties}
            >
              <SmartLink
                href={paper.href}
                className={cn('group absolute flex h-full items-center gap-2.5 whitespace-nowrap', glide)}
                style={{ right: percent(1 - paper.at) }}
              >
                <span className="type-note text-soft max-sm:hidden">{formatMonth(paper.date, 'short')}</span>
                <span className="marker font-[560]">{paper.title}</span>
                <span className="size-2.5 shrink-0 bg-ink" aria-hidden />
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
