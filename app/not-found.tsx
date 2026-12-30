// app/not-found.tsx

import React from 'react';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';

export const metadata: Metadata = { title: 'Page not found' };

const SHADES = [18, 27, 22, 34, 25, 0, 30, 20, 26, 33, 19, 24];

/** A strip of film with one frame missing */
export default function NotFound() {
  return (
    <section id="not-found" data-chapter="Page not found" className="deep flex min-h-svh flex-col justify-end pt-[calc(var(--header)+3rem)] pb-28">
      <div className="mb-14 flex h-24 gap-1 md:h-36 lg:h-44" aria-hidden>
        {SHADES.map((shade, index) =>
          shade === 0 ? (
            <span
              key={index}
              className="grid min-w-28 flex-[2] place-items-center border border-dashed border-edge text-[clamp(1.75rem,4vw,3.5rem)] font-[560] tracking-[-0.03em]"
            >
              404
            </span>
          ) : (
            <span
              key={index}
              className="flex-1 max-sm:nth-[4n+1]:hidden"
              style={{ backgroundColor: `color-mix(in srgb, var(--ink) ${shade}%, var(--paper))` }}
            />
          )
        )}
      </div>
      <div className="wrap">
        <h1 className="type-title rise-in">This frame is missing</h1>
        <p className="type-lead mt-5 max-w-[30em] text-soft">
          The page you are looking for does not exist, or it has moved to another address.
        </p>
        <p className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Button href="/" icon={<ArrowRight size={18} strokeWidth={2} aria-hidden />}>
            Go to the home page
          </Button>
          <TextLink href="/publications" arrow>
            Research
          </TextLink>
          <TextLink href="/projects" arrow>
            Projects
          </TextLink>
        </p>
      </div>
    </section>
  );
}
