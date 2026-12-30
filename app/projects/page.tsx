// app/projects/page.tsx

import React from 'react';
import { ProjectCover } from '@/components/projects/ProjectCover';
import { ProjectsExplorer } from '@/components/projects/ProjectsExplorer';
import { ContactCTA } from '@/components/sections/ContactCTA';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { siteConfig } from '@/lib/config/site';
import { categoryLabels, projectsData } from '@/lib/data/projects';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Projects',
  description:
    'AI, machine learning and full-stack projects by Sazzad Hossain Adib: action localization in video, voice consultations, Bangla dialect recognition, food recognition and more.',
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <>
      <Section id="projects" chapter="Projects" bare>
        <div className="wrap pt-[calc(var(--header)+clamp(2.5rem,6vw,6rem))] pb-24 lg:pb-36">
          <div className="split-grid items-end">
            <h1 className="type-title rise-in">Projects</h1>
            <p className="type-lead fade-in max-w-[27em] [--delay:200ms]">
              {projectsData.length} projects, from thesis research to complete web products.
              Most have a live demo or open code.{' '}
              <TextLink href={siteConfig.links.github}>More is on GitHub</TextLink>.
            </p>
          </div>
          <div className="mt-14 lg:mt-20">
            <ProjectsExplorer
              projects={projectsData.map((project, index) => ({
                id: project.id,
                title: project.title,
                subtitle: project.subtitle,
                description: project.description,
                category: categoryLabels[project.category],
                cover: (
                  <ProjectCover
                    projectId={project.id}
                    sizes="(min-width: 1024px) 80vw, (min-width: 768px) 65vw, 130vw"
                    preload={index === 0}
                    eager={index === 1}
                  />
                ),
              }))}
            />
          </div>
        </div>
      </Section>

      <ContactCTA
        title="Have something in mind?"
        description="From retrieval pipelines to complete AI products: tell me what you are building."
      />
    </>
  );
}
