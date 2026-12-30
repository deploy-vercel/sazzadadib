// app/experience/page.tsx

import React from 'react';
import { ArrowDown } from 'lucide-react';
import { ContactCTA } from '@/components/sections/ContactCTA';
import { EducationFacts } from '@/components/sections/EducationFacts';
import { Recognition } from '@/components/sections/Recognition';
import { TrackView } from '@/components/timeline/TrackView';
import { Button } from '@/components/ui/Button';
import { LinkedText } from '@/components/ui/LinkedText';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { getCareerAxis } from '@/lib/career';
import { siteConfig } from '@/lib/config/site';
import { experienceData } from '@/lib/data/experience';
import { educationData } from '@/lib/data/profile';
import { pageMetadata } from '@/lib/metadata';
import { formatDuration, formatSpan, today } from '@/lib/time';

// Durations and the time axis are measured up to today, so the page is rebuilt once a day
export const revalidate = 86400;

export const metadata = pageMetadata({
  title: 'Experience',
  description:
    'AI Researcher & Developer at Robot Bulls and Research Assistant at MILAB, North South University, with education and competition results on one timeline.',
  path: '/experience',
});

const NAMED_WORK = {
  DUGO: '/publications#dugo-2026',
  'Z-Pruner': '/publications#z-pruner-2025',
  TimeClipAI: '/projects/timeclip-ai',
};

interface EntryProps {
  id: string;
  title: string;
  subtitle: string;
  dates: string;
  duration: string;
  place: string;
  children: React.ReactNode;
}

function Entry({ id, title, subtitle, dates, duration, place, children }: EntryProps) {
  return (
    <article id={id} className="split-grid scroll-mt-10 border-t border-line pt-10 pb-20 lg:pt-14 lg:pb-32">
      <header className="lg:pr-12">
        <div className="lg:sticky lg:top-[calc(var(--header)+3.5rem)]">
          <h3 className="type-section">{title}</h3>
          <p className="type-lead mt-2">{subtitle}</p>
          <p className="mt-5 text-soft">
            {dates}
            <br />
            {duration}
            <br />
            {place}
          </p>
        </div>
      </header>
      <div>{children}</div>
    </article>
  );
}

export default function ExperiencePage() {
  const now = today();
  const views = [
    { label: 'Since 2021', axis: getCareerAxis(now) },
    { label: 'Since 2025', axis: getCareerAxis(now, '2025-01') },
  ];

  return (
    <>
      <section id="overview" data-chapter="Overview" className="deep overflow-x-clip">
        <div className="wrap pt-[calc(var(--header)+clamp(2.5rem,6vw,6rem))] pb-16 lg:pb-24">
          <div className="split-grid items-end">
            <h1 className="type-title rise-in">Experience</h1>
            <div className="fade-in [--delay:200ms]">
              <p className="type-lead max-w-[27em]">
                I build a real-time conversational AI at Robot Bulls and do machine learning research at MILAB.
                Each side makes the other better.
              </p>
              <Button
                href={siteConfig.cvPath}
                className="mt-6"
                icon={<ArrowDown size={18} strokeWidth={2} aria-hidden />}
              >
                Download CV
              </Button>
            </div>
          </div>
          <div className="mt-14 lg:mt-20">
            <TrackView views={views} />
          </div>
        </div>
      </section>

      <Section id="roles" chapter="Roles">
        <h2 className="sr-only">Roles</h2>
        {experienceData.map((role) => (
          <Entry
            key={role.id}
            id={role.id}
            title={role.shortName}
            subtitle={role.role}
            dates={formatSpan(role.start, role.end)}
            duration={formatDuration(role.start, role.end ?? now)}
            place={role.organization === role.shortName ? role.location : role.organization}
          >
            <Reveal>
              <p className="type-lead">{role.summary}</p>
            </Reveal>
            <Reveal>
              <ul className="ruled mt-10">
                {role.highlights.map((highlight) => (
                  <li key={highlight} className="py-3.5">
                    <LinkedText text={highlight} links={NAMED_WORK} />
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-soft">Works with {role.technologies.join(', ')}.</p>
            </Reveal>
          </Entry>
        ))}

        <h2 className="sr-only">Education</h2>
        <Entry
          id={educationData.id}
          title={educationData.institution}
          subtitle={`${educationData.degree} in ${educationData.field}`}
          dates={formatSpan(educationData.start, educationData.end)}
          duration={formatDuration(educationData.start, educationData.end)}
          place={educationData.location}
        >
          <Reveal>
            <EducationFacts />
          </Reveal>
        </Entry>
      </Section>

      <Section id="competitions" chapter="Competitions" className="[&>div]:pt-0">
        <Reveal>
          <h2 className="type-section mb-10 lg:mb-14">Tested in competition</h2>
        </Reveal>
        <Reveal>
          <Recognition />
        </Reveal>
      </Section>

      <ContactCTA
        title="Looking for someone who works on both sides?"
        description="I am glad to talk through any of this in more detail."
      />
    </>
  );
}
