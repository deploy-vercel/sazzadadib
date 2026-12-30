// app/publications/page.tsx

import React from 'react';
import { DialectFigure } from '@/components/figures/DialectFigure';
import { DiarizationFigure } from '@/components/figures/DiarizationFigure';
import { OnlineFigure } from '@/components/figures/OnlineFigure';
import { PruningFigure } from '@/components/figures/PruningFigure';
import { PublicationEntry } from '@/components/publications/PublicationEntry';
import { ContactCTA } from '@/components/sections/ContactCTA';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SmartLink } from '@/components/ui/SmartLink';
import { TextLink } from '@/components/ui/TextLink';
import { siteConfig } from '@/lib/config/site';
import { experienceData } from '@/lib/data/experience';
import { getProject } from '@/lib/data/projects';
import { publicationsData } from '@/lib/data/publications';
import { collaboratingInstitutions, researchThreads, researchTopics } from '@/lib/data/research';
import { pageMetadata } from '@/lib/metadata';
import { JsonLd, publicationJsonLd } from '@/lib/structuredData';
import type { ResearchThread } from '@/lib/types';

export const metadata = pageMetadata({
  title: 'Research',
  description:
    'Papers by Sazzad Hossain Adib: DUGO on online temporal action localization (IEEE BigData 2026), Z-Pruner on pruning large language models (IEEE AICCSA 2025), and Bangla speech recognition.',
  path: '/publications',
});

const FIGURES: Record<string, { title: string; figure: React.ReactNode; tone?: 'deep' }> = {
  'dugo-2026': {
    title: 'Drag the playhead. An online model has to commit to an answer at every moment, while an offline one waits for the whole video.',
    figure: <OnlineFigure />,
    tone: 'deep',
  },
  'z-pruner-2025': {
    title: 'Drag to remove weights. The least important ones go first, and the paper’s results are for a model with half of them gone.',
    figure: <PruningFigure />,
  },
  'bangla-whisperdiar-2026': {
    title: 'Two questions about one recording: what was said, and who said it.',
    figure: <DiarizationFigure />,
  },
  'reg2bangla-2026': {
    title: 'Twenty regional dialects go in, and one written standard comes out.',
    figure: <DialectFigure />,
    tone: 'deep',
  },
};

const METHOD = [
  {
    title: 'Reproduce first',
    body: 'New work starts from reading, reproducing and extending the strongest existing papers, in PyTorch.',
  },
  {
    title: 'Measure on public benchmarks',
    body: 'DUGO is tested on EGTEA, EPIC-Kitchens-100 and MUSES. Z-Pruner is compared with SparseGPT, Wanda and RIA on LLaMA-2, LLaMA-3 and OPT.',
  },
  {
    title: 'Share the work',
    body: 'Every paper can be read for free. Three come with their code, and DUGO has a project page.',
  },
];

/** Everything on this site that belongs to a line of research */
function threadItems(thread: ResearchThread) {
  return [
    ...publicationsData
      .filter((paper) => paper.thread === thread.id)
      .map((paper) => ({ kind: 'Paper', title: paper.shortTitle, href: `#${paper.id}` })),
    ...thread.projectIds.map((id) => ({
      kind: 'Project',
      title: getProject(id)?.title ?? id,
      href: `/projects/${id}`,
    })),
    ...thread.experienceIds.map((id) => ({
      kind: 'Role',
      title: experienceData.find((role) => role.id === id)?.shortName ?? id,
      href: `/experience#${id}`,
    })),
  ];
}

export default function ResearchPage() {
  const coAuthors = [...new Set(publicationsData.flatMap((paper) => paper.authors))].filter(
    (name) => !name.includes('Sazzad')
  );

  return (
    <>
      {publicationsData.map((paper) => (
        <JsonLd key={paper.id} data={publicationJsonLd(paper)} />
      ))}

      <Section id="introduction" chapter="Introduction" bare>
        <div className="wrap split-grid pt-[calc(var(--header)+clamp(2.5rem,6vw,6rem))] pb-20 lg:pb-32">
          <div className="flex flex-col justify-between gap-12">
            <h1 className="type-title rise-in">Research</h1>
            <p className="type-prose fade-in max-w-[27em] text-[clamp(1.35rem,2vw,2.1rem)]! leading-[1.42]! [--delay:200ms]">
              I work on models that can keep up with the world: that follow a video while it plays, fit where
              resources are limited, and understand Bangla the way people speak it.
            </p>
          </div>
          <div className="fade-in [--delay:350ms]">
            <ul className="ruled">
              {publicationsData.map((paper) => (
                <li key={paper.id}>
                  <a
                    href={`#${paper.id}`}
                    className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5 py-3.5"
                  >
                    <span className="type-item marker">{paper.shortTitle}</span>
                    <span className="text-soft">{paper.venue}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <TextLink href={siteConfig.links.scholar} arrow>
                Google Scholar
              </TextLink>
            </p>
          </div>
        </div>
      </Section>

      {publicationsData.map((paper) => {
        const { title, figure, tone } = FIGURES[paper.id] ?? {};
        return (
          <Section key={paper.id} id={paper.id} chapter={paper.shortTitle} tone={tone}>
            <PublicationEntry paper={paper} figure={figure} figureTitle={title ?? ''} />
          </Section>
        );
      })}

      <Section id="threads" chapter="Interests">
        <span id="research-interests" className="block scroll-mt-24" aria-hidden />
        <Reveal>
          <h2 className="type-section max-w-[12em]">Four questions I keep coming back to</h2>
        </Reveal>
        <ul className="ruled mt-12 lg:mt-20">
          {researchThreads.map((thread) => (
            <li key={thread.id} className="split-grid gap-y-6 py-9 lg:py-12">
              <Reveal className="lg:pr-12">
                <h3 className="type-item max-w-[19em]">{thread.question}</h3>
                <p className="mt-3 max-w-[34em] text-soft">
                  {thread.name}. {thread.description}
                </p>
              </Reveal>
              <Reveal>
                <ul className="grid gap-1.5">
                  {threadItems(thread).map((item) => (
                    <li key={item.kind + item.title} className="grid grid-cols-[5rem_minmax(0,1fr)] items-baseline">
                      <span className="text-soft">{item.kind}</span>
                      <span>
                        <SmartLink href={item.href} className="link marker font-[560]">
                          {item.title}
                        </SmartLink>
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="split-grid mt-10 gap-y-3 lg:mt-14">
          <h3 className="type-item">Topics</h3>
          <p className="max-w-[34em]">{researchTopics.join('; ')}.</p>
        </Reveal>
      </Section>

      <Section id="method" chapter="Method" className="[&>div]:pt-0">
        <Reveal>
          <h2 className="type-section">How the work gets done</h2>
        </Reveal>
        <ul className="mt-10 grid gap-x-(--gutter) gap-y-10 md:grid-cols-3 lg:mt-14">
          {METHOD.map((step) => (
            <li key={step.title}>
              <Reveal className="border-t border-line pt-5">
                <h3 className="type-item">{step.title}</h3>
                <p className="mt-2.5 max-w-[28em] text-soft">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <div id="collaboration" className="split-grid mt-24 scroll-mt-24 lg:mt-36">
          <Reveal className="lg:pr-12">
            <h2 className="type-section">With co-authors in three countries</h2>
            <p className="mt-6 max-w-[36em] text-soft">{coAuthors.join(', ')}.</p>
          </Reveal>
          <Reveal>
            <ul className="ruled">
              {collaboratingInstitutions.map((institution) => (
                <li key={institution.name} className="flex flex-wrap items-baseline justify-between gap-x-6 py-3.5">
                  <span>{institution.name}</span>
                  <span className="text-soft">{institution.country}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <ContactCTA
        title="Working on a related question?"
        description="I am looking for PhD positions and research collaborations in efficient AI, video understanding and speech."
      />
    </>
  );
}
