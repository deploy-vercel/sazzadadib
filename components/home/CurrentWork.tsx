// components/home/CurrentWork.tsx

import React from 'react';
import { ConversationFigure } from '@/components/figures/ConversationFigure';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SmartLink } from '@/components/ui/SmartLink';
import { TextLink } from '@/components/ui/TextLink';
import { experienceData } from '@/lib/data/experience';
import { formatMonth } from '@/lib/time';
import type { Experience } from '@/lib/types';

const LAB_WORK = [
  { href: '/publications#dugo-2026', title: 'DUGO', note: 'Accepted at IEEE BigData 2026' },
  { href: '/publications#z-pruner-2025', title: 'Z-Pruner', note: 'Accepted at IEEE AICCSA 2025' },
  { href: '/projects/timeclip-ai', title: 'TimeClipAI', note: 'Undergraduate thesis, December 2025' },
];

/** The bar repeats the hero's notation: it starts at the split line and is still running. */
function RunningSpan({ role }: { role: Experience }) {
  return (
    <Reveal className="max-lg:-ml-(--gutter) -mr-(--gutter) lg:-ml-6">
      <p className="axis relative h-8.5 [--lead:0.1s] [--sweep:0.9s]">
        <span
          className="axis-bar absolute inset-0 bg-now"
          style={{ '--f0': 0, '--f1': 1 } as React.CSSProperties}
          aria-hidden
        />
        <span className="type-note relative flex h-full items-center px-(--gutter) pt-0.5 leading-none text-on-now lg:px-6">
          since {formatMonth(role.start)}
        </span>
      </p>
    </Reveal>
  );
}

function RoleHeading({ role }: { role: Experience }) {
  return (
    <div>
      <h3 className="type-section">
        <SmartLink href={`/experience#${role.id}`} className="marker -ml-1 px-1">
          {role.shortName}
        </SmartLink>
      </h3>
      <p className="type-lead mt-1.5 text-soft">
        {role.role}, {role.location}
      </p>
    </div>
  );
}

export function CurrentWork() {
  const [robotBulls, milab] = ['robot-bulls', 'milab'].map(
    (id) => experienceData.find((role) => role.id === id)!
  );

  return (
    <Section id="current-work" chapter="Current work">
      <h2 className="sr-only">Current work</h2>

      <div className="split-grid gap-y-6 lg:gap-y-10">
        <Reveal>
          <RoleHeading role={robotBulls} />
        </Reveal>
        <RunningSpan role={robotBulls} />
        <Reveal className="lg:pr-12">
          <p className="type-lead max-w-[30em]">{robotBulls.summary}</p>
          <p className="mt-6">
            <TextLink href="/experience#robot-bulls" arrow>
              What the role involves
            </TextLink>
          </p>
        </Reveal>
        <Reveal className="mt-10 lg:mt-3">
          <ConversationFigure />
        </Reveal>
      </div>

      <div className="split-grid mt-24 gap-y-6 lg:mt-36 lg:gap-y-10">
        <Reveal>
          <RoleHeading role={milab} />
        </Reveal>
        <RunningSpan role={milab} />
        <Reveal className="lg:pr-12">
          <p className="type-lead max-w-[30em]">{milab.summary}</p>
        </Reveal>
        <Reveal>
          <ul className="ruled">
            {LAB_WORK.map((item) => (
              <li key={item.href}>
                <SmartLink
                  href={item.href}
                  className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5 py-3.5"
                >
                  <span className="type-item marker">{item.title}</span>
                  <span className="text-soft">{item.note}</span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
