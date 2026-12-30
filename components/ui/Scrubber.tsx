// components/ui/Scrubber.tsx
'use client';

import React from 'react';

interface ScrubberProps {
  value: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  /** Accessible name, e.g. "Playhead" */
  label: string;
  /** What the current position means, read out instead of the bare number */
  valueText: string;
  /** Shown on the flag at the top of the playhead */
  flag: React.ReactNode;
}

/**
 * A playhead: a native range input for keyboard, touch and screen readers, with a line
 * drawn over the figure below it. Place it first inside a positioned element; the line
 * runs down the whole height. Set `--halo` where the line crosses fills of its own colour.
 */
export function Scrubber({ value, max, step, onChange, label, valueText, flag }: ScrubberProps) {
  const at = `${(value / max) * 100}%`;
  return (
    <>
      <div className="relative h-11">
        <input
          type="range"
          min={0}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          aria-label={label}
          aria-valuetext={valueText}
          className="scrubber peer z-20"
        />
        <span
          className="type-note pointer-events-none absolute bottom-0 z-10 bg-(--marker) px-2.5 pt-2 pb-1.5 leading-none font-[560] whitespace-nowrap text-(--on-marker) tabular-nums peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-ink"
          style={{ left: at, transform: `translateX(-${at})` }}
          aria-hidden
        >
          {flag}
        </span>
      </div>
      <span
        className="pointer-events-none absolute top-11 bottom-0 z-10 w-0.5 bg-(--marker) outline-2 outline-(--halo,transparent)"
        style={{ left: at, transform: `translateX(-${at})` }}
        aria-hidden
      />
    </>
  );
}
