// components/figures/OnlineFigure.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Scrubber } from '@/components/ui/Scrubber';
import { cn } from '@/lib/utils';
import { bellPath } from './bell';
import { noise } from './noise';

const LENGTH = 60;
const FRAME = 2;
/** Playback speed: seconds of footage per second */
const SPEED = 5;

/** Made-up footage; the labels are action classes from the cooking videos in EGTEA. */
const ACTIONS = [
  { label: 'open', start: 2, end: 10 },
  { label: 'take', start: 12, end: 19 },
  { label: 'cut', start: 21, end: 34 },
  { label: 'put', start: 36, end: 42 },
  { label: 'pour', start: 44, end: 51 },
  { label: 'wash', start: 52.5, end: 59.5 },
];

const percent = (seconds: number) => `${(seconds / LENGTH) * 100}%`;
const clock = (seconds: number) => `0:${String(Math.floor(seconds)).padStart(2, '0')}`;

const list = (names: string[]) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;

function describe(time: number): string {
  const running = ACTIONS.find((action) => time > action.start && time < action.end);
  const done = ACTIONS.filter((action) => action.end <= time).map((action) => action.label);
  if (time >= LENGTH) return 'The video is over, so the offline model can finally answer as well.';
  return [
    running
      ? `“${running.label}” has been running for ${Math.max(1, Math.round(time - running.start))} seconds.`
      : 'Nothing is running right now.',
    done.length > 0 && `Finished so far: ${list(done)}.`,
    'An offline model would still be waiting for the end.',
  ]
    .filter(Boolean)
    .join(' ');
}

function Lane({ label, className, children }: { label: string; className: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-6 gap-y-1.5 lg:grid-cols-[9.5rem_minmax(0,1fr)] lg:items-center">
      <p className="type-note text-soft">{label}</p>
      <div className={cn('relative', className)}>{children}</div>
    </div>
  );
}

/** Drag the playhead to see what an online model knows at any moment, and an offline one does not. */
export function OnlineFigure() {
  const [time, setTime] = useState(29);
  const [playing, setPlaying] = useState(false);
  const over = time >= LENGTH;

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const passed = ((now - last) / 1000) * SPEED;
      last = now;
      setTime((value) => Math.min(LENGTH, value + passed));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  useEffect(() => {
    if (over) setPlaying(false);
  }, [over]);

  const toggle = () => {
    if (over) setTime(0);
    setPlaying(!playing);
  };

  return (
    <figure>
      <div className="relative">
        {/* The playhead lives in the same column as the lanes */}
        <div className="absolute inset-y-0 right-0 left-0 lg:left-44">
          <Scrubber
            value={time}
            max={LENGTH}
            step={0.5}
            onChange={(value) => {
              setPlaying(false);
              setTime(value);
            }}
            label="Playhead"
            valueText={`${Math.floor(time)} seconds. ${describe(time)}`}
            flag={`now ${clock(time)}`}
          />
        </div>

        <div className="grid gap-4 pt-14 lg:gap-5">
          <Lane label="Video" className="flex h-11 gap-0.5 lg:h-16">
            {Array.from({ length: LENGTH / FRAME }, (_, index) => {
              const start = index * FRAME;
              const seen = start < time;
              const now = seen && start + FRAME >= time;
              return (
                <span
                  key={start}
                  className={cn('flex-1', !seen && 'border border-dashed border-edge', now && 'bg-now')}
                  style={
                    seen && !now
                      ? { backgroundColor: `color-mix(in srgb, var(--ink) ${14 + noise(index) * 22}%, var(--paper))` }
                      : undefined
                  }
                  aria-hidden
                />
              );
            })}
          </Lane>

          <Lane label="Online model" className="h-9">
            <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: percent(time) }} aria-hidden>
              {/* As wide as the lane, whatever the clipped width is */}
              <span className="absolute inset-y-0 left-0" style={{ width: `${(LENGTH / Math.max(time, 0.01)) * 100}%` }}>
                {ACTIONS.map((action) => (
                  <span
                    key={action.start}
                    className={cn(
                      'type-note absolute inset-y-0 flex items-center overflow-hidden px-1 pt-0.5 leading-none transition-colors duration-300 max-sm:text-[0.8125rem] sm:px-2 lg:px-3',
                      action.end <= time ? 'bg-well text-soft' : 'bg-now text-on-now'
                    )}
                    style={{ left: percent(action.start), width: percent(action.end - action.start) }}
                  >
                    {action.label}
                  </span>
                ))}
              </span>
            </span>
          </Lane>

          <Lane label="Its memory" className="h-9 border-b border-line lg:h-14">
            {ACTIONS.map((action) => {
              const spread = (action.end - action.start) * 1.6;
              return (
                <svg
                  key={action.start}
                  viewBox="0 0 100 40"
                  preserveAspectRatio="none"
                  className={cn(
                    'absolute inset-y-0 h-full origin-bottom transition-[opacity,scale] duration-500 ease-out-quint',
                    action.end > time && 'scale-y-0 opacity-0'
                  )}
                  style={{
                    left: percent(Math.max(0, (action.start + action.end) / 2 - spread / 2)),
                    width: percent(spread),
                  }}
                  aria-hidden
                >
                  <path d={bellPath()} fill="var(--ink)" fillOpacity="0.12" stroke="var(--ink)" vectorEffect="non-scaling-stroke" />
                </svg>
              );
            })}
          </Lane>

          <Lane label="Offline model" className="h-9">
            <span className="absolute inset-0 border border-dashed border-edge" aria-hidden />
            {ACTIONS.map((action) => (
              <span
                key={action.start}
                className={cn(
                  'type-note absolute inset-y-0 flex items-center overflow-hidden bg-well px-1 pt-0.5 leading-none text-soft transition-opacity duration-300 max-sm:text-[0.8125rem] sm:px-2 lg:px-3',
                  !over && 'opacity-0'
                )}
                style={{ left: percent(action.start), width: percent(action.end - action.start) }}
                aria-hidden
              >
                {action.label}
              </span>
            ))}
          </Lane>
        </div>
      </div>

      <figcaption className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 lg:ml-44">
        <button
          type="button"
          onClick={toggle}
          className="marker inline-flex min-h-11 items-center gap-2.5 border border-edge px-4 pt-0.5 font-[560] hover:border-transparent"
        >
          {playing ? <Pause size={17} aria-hidden /> : <Play size={17} aria-hidden />}
          {playing ? 'Pause' : over ? 'Play again' : 'Play'}
        </button>
        <p className="min-h-[2.9em] max-w-[34em] flex-1 basis-72 text-soft sm:min-h-0">{describe(time)}</p>
      </figcaption>
    </figure>
  );
}
