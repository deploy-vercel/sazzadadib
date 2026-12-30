// components/publications/PublicationEntry.tsx

import React from 'react';
import { ResultBars } from '@/components/publications/ResultBars';
import { CopyButton } from '@/components/ui/CopyButton';
import { Reveal } from '@/components/ui/Reveal';
import { TextLink } from '@/components/ui/TextLink';
import { toBibtex } from '@/lib/bibtex';
import { OWN_NAME } from '@/lib/data/publications';
import { formatDay } from '@/lib/time';
import type { Publication } from '@/lib/types';

const STATUS: Record<Publication['status'], (paper: Publication) => string> = {
  accepted: (paper) => `Accepted at ${paper.venue}`,
  published: (paper) => `Published in ${paper.venue}`,
  'under-review': (paper) => paper.venue,
};

const LINKS: Array<{ key: keyof Publication['links']; label: string }> = [
  { key: 'arxiv', label: 'arXiv' },
  { key: 'doi', label: 'DOI' },
  { key: 'pdf', label: 'PDF' },
  { key: 'project', label: 'Project page' },
  { key: 'github', label: 'Code' },
];

interface PublicationEntryProps {
  paper: Publication;
  /** A picture of the idea */
  figure: React.ReactNode;
  /** A sentence that introduces the figure */
  figureTitle: string;
}

/**
 * One paper in two voices: the paper itself in serif on the left, and what it means in
 * plain words on the right.
 */
export function PublicationEntry({ paper, figure, figureTitle }: PublicationEntryProps) {
  return (
    <article>
      <Reveal className="split-grid items-end gap-y-4">
        <h2 className="type-title break-words">{paper.shortTitle}</h2>
        <p className="type-lead lg:pb-2">
          {STATUS[paper.status](paper)}
          <span className="block text-soft">Posted on {formatDay(paper.posted)}</span>
        </p>
      </Reveal>

      <Reveal className="mt-14 lg:mt-20">
        <h3 className="type-lead mb-8 max-w-[34em]">{figureTitle}</h3>
        {figure}
      </Reveal>

      {/* On phones the plain-language half comes before the abstract */}
      <div className="split-grid mt-16 gap-y-10 lg:mt-24 lg:grid-rows-[auto_1fr] lg:gap-y-7">
        <Reveal className="lg:pr-12">
          <p className="font-serif text-[clamp(1.5rem,2.3vw,2.4rem)] leading-[1.2] tracking-[-0.012em]">{paper.title}</p>
          <p className="type-prose mt-5 text-soft">
            {paper.authors.map((author, index) => (
              <React.Fragment key={author}>
                {index > 0 && ', '}
                {author === OWN_NAME ? (
                  <span className="bg-now px-1 whitespace-nowrap text-on-now">{author}</span>
                ) : (
                  author
                )}
              </React.Fragment>
            ))}
          </p>
        </Reveal>

        <div className="lg:row-span-2">
          <Reveal>
            <h3 className="sr-only">In plain words</h3>
            <p className="type-lead max-w-[29em]">{paper.summary}</p>
          </Reveal>
          {paper.result && (
            <Reveal className="mt-10">
              <ResultBars result={paper.result} />
            </Reveal>
          )}
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-1.5">
            {LINKS.map(({ key, label }) => {
              const href = paper.links[key];
              return (
                href && (
                  <TextLink key={key} href={href} arrow>
                    {label}
                    <span className="sr-only"> for {paper.shortTitle}</span>
                  </TextLink>
                )
              );
            })}
            <CopyButton text={toBibtex(paper)}>
              Copy BibTeX<span className="sr-only"> for {paper.shortTitle}</span>
            </CopyButton>
          </div>
        </div>

        <Reveal className="max-lg:mt-4 lg:pr-12">
          <p className="type-prose max-w-[36em]">
            <em>Abstract.</em> {paper.abstract}
          </p>
        </Reveal>
      </div>
    </article>
  );
}
