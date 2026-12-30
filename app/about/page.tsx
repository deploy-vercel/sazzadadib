// app/about/page.tsx

import React from 'react';
import Image from 'next/image';
import { ContactCTA } from '@/components/sections/ContactCTA';
import { EducationFacts } from '@/components/sections/EducationFacts';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { siteConfig } from '@/lib/config/site';
import { educationData, goals, principles, profileData } from '@/lib/data/profile';
import { pageMetadata } from '@/lib/metadata';
import { formatSpan } from '@/lib/time';

export const metadata = pageMetadata({
  title: 'About',
  description:
    'Sazzad Hossain Adib works between research and production: real-time conversational AI at Robot Bulls, machine learning research at MILAB, and a B.Sc. from North South University, Dhaka.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <section
        id="story"
        data-chapter="Story"
        className="pt-(--header) lg:grid lg:grid-cols-[calc(100%-var(--split))_minmax(0,1fr)]"
      >
        {/* The portrait needs a light ground: dark hair disappears on charcoal */}
        <div data-theme="light" className="bg-well lg:relative">
          <div className="relative flex h-[92vw] max-h-[36rem] items-end justify-center overflow-hidden lg:sticky lg:top-(--header) lg:h-[calc(100svh-var(--header))] lg:max-h-none">
            <Image
              src="/portrait.webp"
              alt={`Portrait of ${siteConfig.displayName}`}
              width={1500}
              height={1494}
              preload
              sizes="(min-width: 1024px) 64vw, 100vw"
              className="h-[96%] w-auto max-w-none grayscale lg:h-[88%]"
            />
          </div>
        </div>

        <div className="px-(--gutter) pt-12 pb-20 lg:pt-[clamp(3rem,9svh,7rem)] lg:pb-32 lg:pl-10">
          <h1 className="type-title rise-in text-[clamp(2.75rem,5.1vw,6.2rem)]!">
            Engineer by trade, <br className="hidden sm:block" />
            researcher at heart
          </h1>
          <p className="type-lead fade-in mt-6 max-w-[30em] text-soft [--delay:200ms]">{profileData.introduction}</p>

          <div className="mt-12 grid gap-8 lg:mt-20 lg:gap-9">
            {profileData.bio.map((paragraph) => (
              <Reveal key={paragraph.text}>
                <div className="grid gap-x-8 gap-y-3 xl:grid-cols-[minmax(0,1fr)_13.5rem]">
                  <p className="type-prose max-w-[33em]">{paragraph.text}</p>
                  {paragraph.note && (
                    <p className="type-note max-w-[33em] border-t border-line pt-2.5 text-soft xl:mt-[0.65em]">
                      {paragraph.note}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Section id="principles" chapter="Principles" tone="deep">
        <Reveal>
          <h2 className="type-lead text-soft">How I think about the work</h2>
        </Reveal>
        <ul className="mt-10 grid gap-16 lg:mt-16 lg:gap-24">
          {principles.map((principle) => (
            <li key={principle.title}>
              <Reveal className="split-grid items-end gap-y-5">
                <h3 className="type-title text-[clamp(2.4rem,5.4vw,6.4rem)]! lg:pr-10">{principle.title}</h3>
                <p className="max-w-[32em] text-soft lg:pb-2">{principle.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="education" chapter="Education">
        <div className="mirror-grid">
          <Reveal>
            <h2 className="type-section">Education</h2>
          </Reveal>
          <Reveal>
            <h3 className="type-item max-w-[18em]">
              {educationData.degree} in {educationData.field}
            </h3>
            <p className="mt-2 mb-8 text-soft">
              {educationData.institution}, {educationData.location}.{' '}
              {formatSpan(educationData.start, educationData.end)}.
            </p>
            <EducationFacts />
          </Reveal>
        </div>

        <div className="mirror-grid mt-24 lg:mt-36">
          <Reveal>
            <h2 className="type-section max-w-[8em]">What I am working toward</h2>
          </Reveal>
          <Reveal>
            <ul className="ruled">
              {goals.map((goal) => (
                <li key={goal.title} className="py-5">
                  <h3 className="type-item">{goal.title}</h3>
                  <p className="mt-1.5 max-w-[36em] text-soft">{goal.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 flex flex-wrap gap-x-7 gap-y-2">
              <TextLink href="/publications#threads" arrow>
                Research interests
              </TextLink>
              <TextLink href="/skills" arrow>
                Tools and skills
              </TextLink>
            </p>
          </Reveal>
        </div>
      </Section>

      <ContactCTA
        title="The rest is easier to talk about."
        description={
          <>
            Write to me about research, a role or an idea. For the short version of this page, there is{' '}
            <TextLink href={siteConfig.cvPath}>the CV</TextLink>.
          </>
        }
      />
    </>
  );
}
