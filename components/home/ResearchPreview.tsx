// components/home/ResearchPreview.tsx

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { StreamFigure } from '@/components/figures/StreamFigure';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SmartLink } from '@/components/ui/SmartLink';
import { publicationsData } from '@/lib/data/publications';
import { researchThreads } from '@/lib/data/research';

const statusLabel = { accepted: 'Accepted at', published: 'Published in', 'under-review': '' } as const;

/** Research shown as the questions behind it, each answered by the papers that belong to it. */
export function ResearchPreview() {
  const threads = researchThreads
    .map((thread) => ({ ...thread, papers: publicationsData.filter((paper) => paper.thread === thread.id) }))
    .filter((thread) => thread.papers.length > 0);
  const [lead, ...others] = threads;
  const paper = lead.papers[0];

  return (
    <Section id="research" chapter="Research" tone="deep" bare>
      <div className="wrap pt-[clamp(4.5rem,9vw,9.5rem)]">
        <Reveal>
          <h2 className="type-title max-w-[13.5em] text-[clamp(2.4rem,5.4vw,6.4rem)]!">{lead.question}</h2>
        </Reveal>
      </div>

      <StreamFigure className="mt-6 lg:mt-10" />

      <div className="wrap split-grid pt-12 lg:pt-16">
        <Reveal className="lg:pr-12">
          <p className="type-lead max-w-[33em]">
            <SmartLink href={`/publications#${paper.id}`} className="link marker font-[560]">
              {paper.shortTitle}
            </SmartLink>{' '}
            finds where actions begin and end in first-person video as it streams, with no access to future
            frames. Instead of fixed vectors, it remembers past actions as Gaussian distributions.
          </p>
        </Reveal>
        <Reveal>
          <p className="type-lead max-w-[24em] text-soft">
            On EGTEA it reaches an average mAP of 24.3, where the best earlier method in the comparison reached
            21.5. Accepted at {paper.venue}.
          </p>
        </Reveal>
      </div>

      <div className="wrap pt-20 pb-[clamp(4.5rem,9vw,9.5rem)] lg:pt-28">
        <ul className="ruled">
          {others.map((thread) => (
            <li key={thread.id} className="split-grid gap-y-5 py-9 lg:py-12">
              <Reveal className="lg:pr-12">
                <h3 className="type-item max-w-[19em]">{thread.question}</h3>
              </Reveal>
              <Reveal className="grid gap-8">
                {thread.papers.map((item) => (
                  <div key={item.id}>
                    <p className="flex flex-wrap items-baseline justify-between gap-x-6">
                      <SmartLink href={`/publications#${item.id}`} className="link marker type-lead font-[560]!">
                        {item.shortTitle}
                      </SmartLink>
                      <span className="text-soft">
                        {statusLabel[item.status]} {item.venue}
                      </span>
                    </p>
                    <p className="mt-2 max-w-[36em] text-soft">{item.summary}</p>
                  </div>
                ))}
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-10 lg:mt-14">
          <Button href="/publications" icon={<ArrowRight size={18} strokeWidth={2} aria-hidden />}>
            Papers, methods and results
          </Button>
        </Reveal>
      </div>
    </Section>
  );
}
