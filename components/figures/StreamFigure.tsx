// components/figures/StreamFigure.tsx

import React from 'react';
import { cn } from '@/lib/utils';
import { bellPath } from './bell';
import styles from './StreamFigure.module.css';

type Vars = React.CSSProperties & Record<`--${string}`, string | number>;

/** The part of the footage that crosses the "now" line while the figure is on screen */
const FIRST = 74;
const LAST = 125;
/** Moment shown when the stream cannot be tied to scrolling */
const STILL = 107;
const FRAME = 4;

/** Made-up footage; the labels are action classes from the cooking videos in EGTEA. */
const ACTIONS = [
  { label: 'take', start: 2, end: 8 },
  { label: 'wash', start: 11, end: 24 },
  { label: 'open', start: 27, end: 33 },
  { label: 'take', start: 35, end: 42 },
  { label: 'cut', start: 45, end: 61 },
  { label: 'put', start: 64, end: 70 },
  { label: 'open', start: 73, end: 80 },
  { label: 'pour', start: 82, end: 93 },
  { label: 'put', start: 95, end: 100 },
  { label: 'wash', start: 103, end: 117 },
  { label: 'take', start: 120, end: 132 },
];

const SHADES = [16, 24, 20, 32, 27, 18, 13, 22, 30, 25, 17, 28];

/** One background image holds a dozen frames and repeats for the whole stream */
const frames = `linear-gradient(90deg, ${SHADES.map((shade, index) => {
  const from = `calc(${index * FRAME} * var(--unit))`;
  const to = `calc(${(index + 1) * FRAME} * var(--unit) - 3px)`;
  const next = `calc(${(index + 1) * FRAME} * var(--unit))`;
  return `color-mix(in srgb, var(--ink) ${shade}%, var(--paper)) ${from} ${to}, transparent ${to} ${next}`;
}).join(', ')})`;

const place = (start: number, length: number): Vars => ({ '--start': start, '--length': length });
const progress = (moment: number) => (moment - FIRST) / (LAST - FIRST);

interface LaneProps {
  label: string;
  className: string;
  past: React.ReactNode;
  future?: React.ReactNode;
}

function Lane({ label, className, past, future }: LaneProps) {
  return (
    <div className="relative">
      <p className="type-note mb-2 max-w-[72vw] px-(--gutter) text-soft lg:absolute lg:inset-y-0 lg:left-(--split) lg:mb-0 lg:flex lg:max-w-none lg:items-center lg:pr-(--gutter) lg:pl-6">
        <span className={cn(Boolean(future) && 'lg:absolute lg:bottom-full lg:mb-2.5 lg:w-[36vw]')}>{label}</span>
      </p>
      <div className={cn(styles.lane, className)} aria-hidden>
        <div className={styles.past}>{past}</div>
        <div className={styles.future}>{future}</div>
      </div>
    </div>
  );
}

/**
 * What DUGO does, as a picture: frames arrive one by one, actions are marked while they
 * are still running, and finished ones are remembered as distributions.
 */
export function StreamFigure({ className }: { className?: string }) {
  return (
    <figure
      className={cn(styles.figure, 'relative', className)}
      style={{ '--first': FIRST, '--last': LAST, '--still': STILL } as Vars}
    >
      <div className="relative grid gap-5 pt-14 lg:gap-7 lg:pt-20">
        <span
          className="absolute inset-y-0 left-(--now-at) z-10 w-0.5 -translate-x-full bg-now"
          aria-hidden
        >
          <span className="type-note absolute top-0 right-0 bg-now px-2 pt-1.5 pb-1 leading-none font-[560] text-on-now">
            now
          </span>
        </span>

        <Lane
          label="Frames arrive one at a time. What comes next is unknown."
          className="h-12 lg:h-15"
          past={
            <>
              <div className={styles.track}>
                <div className={styles.at} style={{ ...place(0, LAST + FRAME), backgroundImage: frames, backgroundSize: `calc(${SHADES.length * FRAME} * var(--unit)) 100%` }} />
              </div>
              <span className="absolute inset-y-0 right-0 w-[calc(var(--unit)*3.2)] bg-now" />
            </>
          }
          future={
            <div className={styles.track}>
              {Array.from({ length: 28 }, (_, index) => FIRST - 2 + index * FRAME).map((start) => (
                <span key={start} className={styles.at} style={place(start, FRAME)}>
                  <span className="absolute inset-y-0 left-0 right-[3px] border border-dashed border-edge" />
                </span>
              ))}
            </div>
          }
        />

        <Lane
          label="Each action is marked while it runs and closed when it ends."
          className="h-8.5"
          past={
            <div className={styles.track}>
              {ACTIONS.map(({ label, start, end }) => (
                <span
                  key={start}
                  className={cn(styles.at, styles.action, 'type-note flex items-center overflow-hidden pt-0.5 pl-2.5 leading-none')}
                  data-done={end <= STILL}
                  style={{ ...place(start, end - start), '--p': progress(end) } as Vars}
                >
                  {label}
                </span>
              ))}
            </div>
          }
        />

        <Lane
          label="Past actions are remembered as distributions, not as fixed vectors."
          className="h-12 border-b border-line lg:h-15"
          past={
            <div className={styles.track}>
              {ACTIONS.map(({ start, end }) => {
                const spread = (end - start) * 1.5;
                return (
                  <svg
                    key={start}
                    viewBox="0 0 100 40"
                    preserveAspectRatio="none"
                    className={cn(styles.at, styles.bell, 'h-full')}
                    data-done={end <= STILL}
                    style={{ ...place((start + end) / 2 - spread / 2, spread), '--p': progress(end) } as Vars}
                  >
                    <path d={bellPath()} fill="var(--ink)" fillOpacity="0.12" stroke="var(--ink)" vectorEffect="non-scaling-stroke" />
                  </svg>
                );
              })}
            </div>
          }
        />

        <Lane
          label="Local motion and long-range context are read together."
          className="h-11"
          past={
            <div className="type-note absolute inset-0 text-right leading-none text-soft">
              <span className="absolute top-0 right-0 h-2.5 w-[calc(var(--unit)*9)] border-x border-b border-edge" />
              <span className="absolute top-5 right-0 h-2.5 w-full border-r border-b border-edge" />
            </div>
          }
        />
      </div>
    </figure>
  );
}
