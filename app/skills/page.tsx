// app/skills/page.tsx

import React from 'react';
import { ContactCTA } from '@/components/sections/ContactCTA';
import { SkillIndex } from '@/components/skills/SkillIndex';
import { Section } from '@/components/ui/Section';
import { pageMetadata } from '@/lib/metadata';
import { getSkillIndex } from '@/lib/skillIndex';

export const metadata = pageMetadata({
  title: 'Skills',
  description:
    'Programming languages, machine learning, language models, speech, vision and full-stack tools that Sazzad Hossain Adib works with, and the projects and papers where each was used.',
  path: '/skills',
});

export default function SkillsPage() {
  return (
    <>
      <Section id="skills" chapter="Skills" bare>
        <div className="wrap pt-[calc(var(--header)+clamp(2.5rem,6vw,6rem))] pb-16 lg:pb-24">
          <div className="split-grid mb-10 items-end lg:mb-20">
            <h1 className="type-title rise-in">Skills</h1>
            <p className="type-lead fade-in max-w-[27em] [--delay:200ms]">
              An index of what I work with. The names under each entry say where I used it. Pick a project, paper
              or role to see what went into it.
            </p>
          </div>
          <SkillIndex {...getSkillIndex()} />
        </div>
      </Section>

      <ContactCTA
        title="Need this mix on a team?"
        description="I work across research prototypes and production engineering, and I am open to roles that need both."
      />
    </>
  );
}
