// components/contact/TimeCompare.tsx
'use client';

import React, { useState } from 'react';
import { Scrubber } from '@/components/ui/Scrubber';
import { LocalTime } from '@/components/ui/LocalTime';
import { offsetFrom, useNow } from '@/components/ui/useNow';
import { cn } from '@/lib/utils';

const HOUR = 60;
const DAY = 24 * HOUR;
/** Shaded on both rulers: 10 PM to 6 AM */
const NIGHT = { start: 22 * HOUR, length: 8 * HOUR };
const TICKS = [0, 6 * HOUR, 12 * HOUR, 18 * HOUR];

const wrap = (minutes: number) => ((minutes % DAY) + DAY) % DAY;
const percent = (minutes: number) => `${(minutes / DAY) * 100}%`;

/** 0 becomes "12 AM" and 830 becomes "1:50 PM" */
function clock(minutes: number): string {
  const time = wrap(Math.round(minutes));
  const hour = Math.floor(time / HOUR);
  const rest = time % HOUR;
  return `${hour % 12 || 12}${rest ? `:${String(rest).padStart(2, '0')}` : ''} ${hour < 12 ? 'AM' : 'PM'}`;
}

/** Where a clock's night falls on the visitor's day; it can wrap around midnight. */
function nights(offset: number) {
  const start = wrap(NIGHT.start - offset);
  const end = start + NIGHT.length;
  return end <= DAY ? [{ start, end }] : [{ start: 0, end: end - DAY }, { start, end: DAY }];
}

interface TimeCompareProps {
  timeZone: string;
  place: string;
}

/**
 * Two clocks side by side for anyone planning a call from another time zone: read straight
 * down to convert, or drag the line to another hour.
 */
export function TimeCompare({ timeZone, place }: TimeCompareProps) {
  const now = useNow();
  const [picked, setPicked] = useState<number | null>(null);

  const offset = now ? offsetFrom(timeZone, now) * HOUR : 0;
  const same = now !== null && offset === 0;
  const at = picked ?? (now ? now.getHours() * HOUR + now.getMinutes() : DAY / 2);
  const inWords = same
    ? `${clock(at)} for both of us`
    : `${clock(at)} for you is ${clock(at + offset)} in ${place}`;

  const rulers = same
    ? [{ label: 'Both', offset }]
    : [
        { label: 'You', offset: 0 },
        { label: place, offset },
      ];

  return (
    <div>
      <p className="type-lead min-h-[2.64em]">
        {picked === null ? <LocalTime timeZone={timeZone} place={place} /> : inWords}.{' '}
        {picked !== null && (
          <button type="button" onClick={() => setPicked(null)} className="link marker">
            Back to now
          </button>
        )}
      </p>

      {/* The rulers need the visitor's clock, so they are only shown once it is known */}
      <div className={cn('grid grid-cols-[3.75rem_minmax(0,1fr)] pb-7', !now && 'invisible')}>
        <div className="pt-11">
          {rulers.map((ruler) => (
            <p key={ruler.label} className="h-18 pt-2.5 leading-none last:h-9">
              {ruler.label}
            </p>
          ))}
        </div>
        <div className="relative [--halo:var(--paper)]">
          <Scrubber
            value={at}
            max={DAY - 1}
            step={15}
            onChange={setPicked}
            label="Time of day"
            valueText={inWords}
            flag={picked === null ? 'now' : clock(at)}
          />
          {rulers.map((ruler) => (
            <div key={ruler.label} className="h-18 last:h-9">
              <div className="relative h-9 bg-raised">
                {nights(ruler.offset).map(({ start, end }) => (
                  <span
                    key={start}
                    className="absolute inset-y-0 bg-ink"
                    style={{ left: percent(start), width: percent(end - start) }}
                  />
                ))}
                {/* Words sit above the line, so it passes behind them */}
                {nights(ruler.offset).map(({ start, end }) => (
                  <span
                    key={start}
                    className="type-note pointer-events-none absolute top-1/2 z-20 -translate-y-1/2 bg-ink px-1.5 pt-0.5 leading-none text-paper"
                    style={{ left: percent(start) }}
                  >
                    {end - start >= 5 * HOUR && 'Night'}
                  </span>
                ))}
              </div>
              <div className="type-note pointer-events-none relative z-20 mt-1.5 grid grid-cols-4 leading-none tabular-nums">
                {TICKS.map((tick) => (
                  <span key={tick} className="border-l border-ink pt-0.5 pl-1">
                    <span className="bg-paper px-0.5">{clock(tick + ruler.offset)}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
