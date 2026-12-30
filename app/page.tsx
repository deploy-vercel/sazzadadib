// app/page.tsx

import React from 'react';
import { CurrentWork } from '@/components/home/CurrentWork';
import { ProjectIndex } from '@/components/home/ProjectIndex';
import { ResearchPreview } from '@/components/home/ResearchPreview';
import { Hero } from '@/components/layout/Hero';
import { ProjectCover } from '@/components/projects/ProjectCover';
import { ContactCTA } from '@/components/sections/ContactCTA';
import { Recognition } from '@/components/sections/Recognition';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { getProject, projectsData } from '@/lib/data/projects';
import { coreStack } from '@/lib/data/skills';

// The hero's time axis ends today, so the page is rebuilt once a day
export const revalidate = 86400;

const SELECTED = ['timeclip-ai', 'shobdotori', 'ai-doctor-assistant', 'deshiplate-ai'];

export default function HomePage() {
  const entries = SELECTED.map((id) => {
    const { title, subtitle, description } = getProject(id)!;
    return {
      id,
      title,
      subtitle,
      description,
      cover: <ProjectCover projectId={id} sizes="(min-width: 1024px) 60vw, 130vw" />,
    };
  });

  return (
    <>
      <Hero />
      <CurrentWork />
      <ResearchPreview />

      <Section id="projects" chapter="Projects">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 lg:mb-14">
          <h2 className="type-item">Selected projects</h2>
          <TextLink href="/projects" arrow>
            All {projectsData.length} projects
          </TextLink>
        </div>
        <ProjectIndex entries={entries} />
      </Section>

      <Section id="recognition" chapter="Competitions" className="[&>div]:pt-0">
        <Reveal>
          <h2 className="type-section mb-10 lg:mb-14">Tested in competition</h2>
        </Reveal>
        <Reveal>
          <Recognition />
        </Reveal>
        <Reveal className="mt-20 lg:mt-28">
          <p className="type-section text-soft">
            <span className="text-ink">Works with</span> {coreStack.slice(0, -1).join(', ')} and{' '}
            {coreStack[coreStack.length - 1]}.
          </p>
          <p className="mt-6">
            <TextLink href="/skills" arrow>
              See where each one was used
            </TextLink>
          </p>
        </Reveal>
      </Section>

      <ContactCTA
        title="Working on something like this? I would like to hear about it."
        description="I am open to PhD positions, research collaborations, research internships and AI engineering roles."
      />
    </>
  );
}
