// components/projects/TypeCovers.tsx
// Covers for projects without an interface. Sizes are in container units, so the same
// drawing works as a small thumbnail and as a full-width image.

import React from 'react';
import { dialects } from '@/lib/data/dialects';

/**
 * Bangla letters hang from a line, the matra. Here the line runs edge to edge, with the
 * twenty dialects above it and the word that came out of them, "vessel of words", below.
 *
 * It is only drawn when it comes near the screen, which also keeps the Bangla font from
 * being downloaded for a cover that nobody has scrolled to yet.
 */
export function DialectCover() {
  return (
    <div className="deep @container absolute inset-0 overflow-hidden [content-visibility:auto]">
      <div className="flex h-full flex-col">
        <p className="flex h-[46%] items-end px-[5cqw] pb-[2cqw] text-[2.7cqw] leading-[1.32] [word-spacing:1.4cqw] text-soft">
          {/* Stops short of the vowel sign that loops above the line on the right */}
          <span className="max-w-[61cqw]">{dialects.join(' ')}</span>
        </p>
        <p lang="bn" className="relative font-bangla text-[25.5cqw] leading-none font-[600] text-ink">
          <span className="absolute top-[0.153em] left-0 h-[0.062em] w-full bg-ink" aria-hidden />
          <span className="relative block pl-[4.6cqw]">শব্দতরী</span>
        </p>
      </div>
    </div>
  );
}

/** The two reported accuracies, drawn to scale. */
export function AccuracyCover() {
  const results = [
    { value: 99.1, label: 'Patient status' },
    { value: 89, label: 'Injury type' },
  ];
  return (
    <div className="@container absolute inset-0 overflow-hidden bg-well text-ink">
      <dl className="flex h-full flex-col">
        {results.map((result) => (
          <div
            key={result.label}
            className="flex flex-1 flex-col justify-between border-b-[0.5cqw] border-well px-[5cqw] py-[3.4cqw] text-on-now last:border-b-0"
            style={{ backgroundImage: `linear-gradient(to right, var(--now) ${result.value}%, transparent 0)` }}
          >
            <dt className="text-[3.05cqw] leading-none">{result.label}</dt>
            <dd className="text-[17cqw] leading-[0.75] font-[560] tracking-[-0.04em]">{result.value}%</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
