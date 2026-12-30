// components/figures/DiarizationFigure.tsx

import React from 'react';
import { cn } from '@/lib/utils';
import { noise } from './noise';

type Vars = React.CSSProperties & Record<`--${string}`, string | number>;

/** An invented exchange: two people, one short overlap */
const TURNS = [
  { speaker: 0, from: 0.015, to: 0.2, text: 'আপনি কেমন আছেন?', meaning: 'How are you?' },
  { speaker: 1, from: 0.235, to: 0.485, text: 'আমি ভালো আছি, ধন্যবাদ।', meaning: 'I am fine, thank you.' },
  { speaker: 0, from: 0.47, to: 0.725, text: 'আজ কোথায় যাচ্ছেন?', meaning: 'Where are you going today?' },
  { speaker: 1, from: 0.765, to: 0.965, text: 'বাজারে যাচ্ছি।', meaning: 'To the market.' },
];
const SPEAKERS = ['First speaker', 'Second speaker'];
const BARS = 150;

const wave = Array.from({ length: BARS }, (_, index) => {
  const at = index / BARS;
  const turn = TURNS.find((item) => at >= item.from && at <= item.to);
  if (!turn) return { at, height: 0.04 };
  const inside = (at - turn.from) / (turn.to - turn.from);
  const swell = Math.sin(Math.min(1, inside * 1.06) * Math.PI) ** 0.5;
  const syllable = 0.45 + 0.55 * Math.abs(Math.sin(inside * Math.PI * 6 + turn.speaker));
  return { at, height: 0.06 + 0.94 * swell * syllable * (0.5 + 0.5 * noise(index + 40)) };
});

/** One recording goes in; who spoke when, and what they said, comes out. */
export function DiarizationFigure() {
  return (
    <figure>
      <div className="axis grid gap-4 [--sweep:2.4s] lg:gap-5">
        <div className="grid gap-x-6 gap-y-1.5 lg:grid-cols-[9.5rem_minmax(0,1fr)] lg:items-center">
          <p className="type-note text-soft">One recording</p>
          <div className="relative h-20 lg:h-28" aria-hidden>
            {wave.map((bar) => (
              <span
                key={bar.at}
                className="axis-item absolute top-1/2 w-[0.34%] min-w-px -translate-y-1/2 bg-ink"
                style={{ left: `${bar.at * 100}%`, height: `${bar.height * 100}%`, '--f0': bar.at } as Vars}
              />
            ))}
          </div>
        </div>

        {SPEAKERS.map((speaker, lane) => (
          <div key={speaker} className="grid gap-x-6 gap-y-1.5 lg:grid-cols-[9.5rem_minmax(0,1fr)] lg:items-center">
            <p className="type-note text-soft">{speaker}</p>
            <ul className="relative h-19 border-b border-line">
              {TURNS.filter((turn) => turn.speaker === lane).map((turn) => (
                <li key={turn.from} className="absolute inset-y-0" style={{ left: `${turn.from * 100}%`, width: `${(turn.to - turn.from) * 100}%` }}>
                  <span
                    className={cn('axis-bar block h-2.5', lane === 0 ? 'bg-ink' : 'bg-edge')}
                    style={{ '--f0': turn.from, '--f1': turn.to } as Vars}
                    aria-hidden
                  />
                  <span className="axis-item mt-1.5 block" style={{ '--f0': turn.to - 0.05 } as Vars}>
                    <span lang="bn" className="block font-bangla text-[clamp(0.85rem,1.5vw,1.4rem)] leading-[1.35] font-[600] sm:whitespace-nowrap">
                      {turn.text}
                    </span>
                    <span className="type-note block leading-[1.2] text-soft max-sm:sr-only">{turn.meaning}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figcaption className="type-note mt-6 max-w-[46em] text-soft lg:ml-44">
        An invented exchange. Whisper writes down the words, PyAnnote works out who said them, and people do talk
        over each other.
      </figcaption>
    </figure>
  );
}
