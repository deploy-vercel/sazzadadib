// components/figures/ConversationFigure.tsx

import React from 'react';
import { cn } from '@/lib/utils';
import { noise } from './noise';

type Vars = React.CSSProperties & Record<`--${string}`, string | number>;

type Marks = 'wave' | 'words' | 'tokens' | 'mouths';

/** Where each stage starts and stops within one turn, from 0 to 1. The order and the
    overlap are the point; the figure is not drawn from measurements. */
const STAGES: Array<{ label: string; from: number; to: number; marks: Marks }> = [
  { label: 'You speak', from: 0, to: 0.36, marks: 'wave' },
  { label: 'Speech to text', from: 0.07, to: 0.4, marks: 'words' },
  { label: 'Language model', from: 0.33, to: 0.8, marks: 'tokens' },
  { label: 'Text to speech', from: 0.43, to: 0.95, marks: 'wave' },
  { label: 'Face', from: 0.46, to: 1, marks: 'mouths' },
];
const REPLY_AT = 0.46;

const STEP: Record<Marks, number> = { wave: 0.0105, words: 0.048, tokens: 0.0195, mouths: 0.058 };

function marksFor(from: number, to: number, kind: Marks, seed: number) {
  const step = STEP[kind];
  const count = Math.floor((to - from) / step);
  return Array.from({ length: count }, (_, index) => {
    const at = from + index * step;
    const position = index / count;
    const random = noise(seed * 100 + index);
    if (kind === 'wave') {
      // Speech comes in phrases, so the loudness swells and drops
      const phrase = Math.abs(Math.sin(position * Math.PI * 3.1 + seed));
      return { at, width: 0.0058, height: 0.14 + 0.86 * phrase * (0.45 + 0.55 * random) };
    }
    if (kind === 'words') return { at, width: step * (0.45 + 0.42 * random), height: 0.42 };
    if (kind === 'tokens') return { at, width: step * 0.66, height: 0.42 };
    return { at, width: step * 0.82, height: 0.12 + 0.88 * random };
  });
}

/** Lips, from closed (0) to wide open (1) */
function Mouth({ open, style }: { open: number; style: React.CSSProperties }) {
  const lower = 14.5 + open * 6;
  return (
    <svg viewBox="0 0 30 24" className="axis-item absolute top-1/2 -translate-y-1/2 overflow-visible" style={style}>
      <path
        d={`M1 10.5C6 8 9 4.5 12 4.5c1.400 0 2 .9 3 .9s1.600-.9 3-.9c3 0 6 3.500 11 6C25 ${lower} 20 ${lower + 2.5} 15 ${lower + 2.5}S5 ${lower} 1 10.5z`}
        fill="var(--now)"
        stroke="var(--ink)"
        strokeLinejoin="round"
      />
      <path d={`M4 10.7C9 9.4 21 9.4 26 10.7C22 ${11 + open * 8} 8 ${11 + open * 8} 4 10.7z`} fill="var(--ink)" stroke="var(--ink)" strokeLinejoin="round" />
    </svg>
  );
}

/** Everything appears in the order it would happen, driven by the `.axis` animations. */
export function ConversationFigure({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="axis grid grid-cols-[6.4rem_minmax(0,1fr)] gap-x-4 [--sweep:2.6s] sm:grid-cols-[7.5rem_minmax(0,1fr)]" aria-hidden>
        <div className="grid auto-rows-[2.75rem] items-center">
          {STAGES.map((stage) => (
            <span key={stage.label} className="type-note leading-none">
              {stage.label}
            </span>
          ))}
        </div>
        <div className="relative">
          <span className="axis-playhead absolute inset-y-0 w-0.5 bg-ink" />
          <span
            className="axis-item absolute -inset-y-2 border-l border-ink"
            style={{ left: `${REPLY_AT * 100}%`, '--f0': REPLY_AT } as Vars}
          >
            <span className="type-note absolute bottom-full left-0 mb-0.5 -translate-x-px leading-none whitespace-nowrap">
              the reply starts
            </span>
          </span>
          <div className="grid auto-rows-[2.75rem]">
            {STAGES.map((stage, row) => (
              <div key={stage.label} className="relative border-b border-line last:border-b-0">
                {marksFor(stage.from, stage.to, stage.marks, row + 1).map((mark) =>
                  stage.marks === 'mouths' ? (
                    <Mouth
                      key={mark.at}
                      open={mark.height}
                      style={{ left: `${mark.at * 100}%`, width: `${mark.width * 100}%`, '--f0': mark.at } as Vars}
                    />
                  ) : (
                    <span
                      key={mark.at}
                      className={cn('axis-item absolute top-1/2 -translate-y-1/2', stage.marks === 'tokens' ? 'bg-ink' : 'bg-soft')}
                      style={
                        {
                          left: `${mark.at * 100}%`,
                          width: `max(1.5px, ${mark.width * 100}%)`,
                          height: `${mark.height * 1.9}rem`,
                          '--f0': mark.at,
                        } as Vars
                      }
                    />
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="type-note mt-5 max-w-[34em] text-soft">
        One turn of conversation, streamed. Every stage starts before the one above it has finished, so the
        face can begin to answer while the rest of the answer is still being written.
      </figcaption>
    </figure>
  );
}
