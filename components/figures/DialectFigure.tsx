// components/figures/DialectFigure.tsx

import React from 'react';
import { dialects } from '@/lib/data/dialects';
import { noise } from './noise';

type Vars = React.CSSProperties & Record<`--${string}`, string | number>;

const POINTS = 88;

/** One line of speech: quiet at both ends, with its own rhythm. Drawn, not recorded. */
function speechLine(seed: number): string {
  const phrases = 2 + Math.floor(noise(seed + 5) * 3);
  const points = Array.from({ length: POINTS + 1 }, (_, index) => {
    const position = index / POINTS;
    const envelope = Math.sin(position * Math.PI) ** 0.7;
    const phrase = Math.abs(Math.sin(position * Math.PI * phrases + seed));
    const swing = (noise(seed * 200 + index) - 0.5) * 2;
    return `${(position * 1000).toFixed(0)} ${(20 + swing * envelope * phrase * 19).toFixed(1)}`;
  });
  return `M${points.join('L')}`;
}

/** Twenty ways of saying it become one way of writing it. */
export function DialectFigure() {
  return (
    <figure>
      <div className="grid items-center gap-y-10 lg:grid-cols-[calc(var(--split)-var(--gutter))_minmax(0,1fr)]">
        <ol className="axis [--sweep:1.8s]" aria-label="Regional dialects">
          {dialects.map((name, index) => (
            <li key={name} className="grid h-6 grid-cols-[6.6rem_minmax(0,1fr)] items-center lg:h-7">
              <span className="type-note leading-none text-soft">{name}</span>
              <svg
                viewBox="0 0 1000 40"
                preserveAspectRatio="none"
                className="axis-item h-[190%] w-full self-center"
                style={{ '--f0': index / dialects.length } as Vars}
                aria-hidden
              >
                <path d={speechLine(index + 1)} fill="none" stroke="var(--ink)" vectorEffect="non-scaling-stroke" />
              </svg>
            </li>
          ))}
        </ol>
        <div className="border-now max-lg:border-t-2 max-lg:pt-6 lg:flex lg:h-full lg:items-center lg:border-l-2 lg:pl-6">
          <p>
            <span lang="bn" className="block font-bangla text-[clamp(3.2rem,8.2vw,9.8rem)] leading-[1.12] font-[600] tracking-[-0.01em]">
              প্রমিত <br className="max-sm:hidden" />
              বাংলা
            </span>
            <span className="type-lead mt-2 block text-soft">Standard Bangla</span>
          </p>
        </div>
      </div>
    </figure>
  );
}
