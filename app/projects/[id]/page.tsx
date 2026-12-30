// app/projects/[id]/page.tsx

import React, { ViewTransition } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { ProjectCover } from '@/components/projects/ProjectCover';
import { ProjectEntry } from '@/components/projects/ProjectEntry';
import { ProjectGallery } from '@/components/projects/ProjectGallery';
import { ContactCTA } from '@/components/sections/ContactCTA';
import { Button } from '@/components/ui/Button';
import { FactList } from '@/components/ui/FactList';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { categoryLabels, getProject, projectsData } from '@/lib/data/projects';
import { publicationsData } from '@/lib/data/publications';
import { researchThreads } from '@/lib/data/research';
import { pageMetadata } from '@/lib/metadata';
import { getProjectCover, getProjectImages } from '@/lib/projectImages';
import { JsonLd, projectJsonLd } from '@/lib/structuredData';
import type { Project } from '@/lib/types';

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsData.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${id}`,
    ownImage: true,
  });
}

/** Papers from the same line of research */
function relatedPapers(projectId: string) {
  const thread = researchThreads.find((item) => item.projectIds.includes(projectId));
  return publicationsData.filter((paper) => paper.thread === thread?.id);
}

/** Same category first, then whatever comes next in the list */
function relatedProjects(project: Project): Project[] {
  const index = projectsData.indexOf(project);
  const following = [...projectsData.slice(index + 1), ...projectsData.slice(0, index)];
  return [
    ...following.filter((item) => item.category === project.category),
    ...following.filter((item) => item.category !== project.category),
  ].slice(0, 3);
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  const images = await getProjectImages(project.id);
  const papers = relatedPapers(project.id);
  const related = relatedProjects(project);
  const code = !project.githubPrivate && project.github;

  return (
    <>
      <JsonLd data={projectJsonLd(project, getProjectCover(project.id)?.src)} />

      <Section id="overview" chapter="Overview" bare>
        <div className="wrap pt-[calc(var(--header)+clamp(1.5rem,3.2vw,3.5rem))]">
          <p className="fade-in">
            <TextLink href="/projects">All projects</TextLink>
          </p>
          <h1 className="type-title rise-in mt-6 max-w-[11em] break-words">{project.title}</h1>
          <p className="type-lead mt-3 text-soft">{project.subtitle}</p>
        </div>

        <ViewTransition name={`project-${project.id}`}>
          <div className="relative mt-10 aspect-[8/5] overflow-hidden md:aspect-[2/1] lg:mt-14 lg:ml-(--gutter) lg:aspect-[21/9]">
            <ProjectCover projectId={project.id} sizes="150vw" preload />
          </div>
        </ViewTransition>

        <div className="wrap split-grid pt-12 pb-20 lg:pt-20 lg:pb-32">
          <div className="lg:pr-12">
            <p className="type-lead max-w-[31em] text-[clamp(1.35rem,2vw,2.1rem)]!">{project.overview}</p>
            {(project.demo || code) && (
              <p className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
                {project.demo && (
                  <Button href={project.demo} icon={<ArrowUpRight size={18} strokeWidth={2} aria-hidden />}>
                    Open the live demo
                  </Button>
                )}
                {code && (
                  <TextLink href={code} arrow>
                    Read the code
                  </TextLink>
                )}
              </p>
            )}
          </div>
          <FactList
            facts={[
              { label: 'Field', value: categoryLabels[project.category] },
              ...(project.context ? [{ label: 'Context', value: project.context }] : []),
              { label: 'Built with', value: project.technologies.join(', ') },
              ...(papers.length > 0
                ? [
                    {
                      label: papers.length > 1 ? 'Papers' : 'Paper',
                      value: papers.map((paper, index) => (
                        <React.Fragment key={paper.id}>
                          {index > 0 && ', '}
                          <TextLink href={`/publications#${paper.id}`}>{paper.shortTitle}</TextLink>
                        </React.Fragment>
                      )),
                    },
                  ]
                : []),
              ...(project.githubPrivate ? [{ label: 'Code', value: 'Not public' }] : []),
            ]}
          />
        </div>
      </Section>

      <Section id="approach" chapter="Approach" tone="deep">
        <Reveal>
          <h2 className="type-section max-w-[12em]">What was hard, and what I did about it</h2>
        </Reveal>
        <ol className="ruled mt-12 lg:mt-20">
          {project.approach.map((item) => (
            <li key={item.problem}>
              <Reveal className="split-grid gap-y-4 py-8 lg:py-12">
                <p className="type-item max-w-[20em] font-[440] text-soft lg:pr-12">{item.problem}</p>
                <p className="type-lead max-w-[27em]">{item.response}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {project.results && (
        <Section id="results" chapter="Results" className="[&>div]:pb-0">
          <h2 className="sr-only">Results</h2>
          <Reveal>
            <dl className="flex flex-wrap gap-x-[clamp(2.5rem,7vw,8rem)] gap-y-10">
              {project.results.map((result) => (
                <div key={result.label} className="flex flex-col-reverse">
                  <dt className="type-lead mt-2 text-soft">{result.label}</dt>
                  <dd className="type-title">{result.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Section>
      )}

      <Section id="features" chapter="Features">
        <div className="split-grid">
          <Reveal>
            <h2 className="type-section">What it does</h2>
          </Reveal>
          <Reveal>
            <ul className="ruled">
              {project.features.map((feature) => (
                <li key={feature} className="py-3.5">
                  {feature}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {images.length > 0 && (
        <Section id="pictures" chapter="Pictures" className="[&>div]:pt-0">
          <h2 className="sr-only">Pictures</h2>
          <Reveal>
            <ProjectGallery images={images} />
          </Reveal>
        </Section>
      )}

      <Section id="more" chapter="More projects" className="[&>div]:pt-0">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t border-line pt-8 lg:mb-12">
          <h2 className="type-item">More projects</h2>
          <TextLink href="/projects" arrow>
            All {projectsData.length} projects
          </TextLink>
        </div>
        <ul className="grid gap-x-(--gutter) gap-y-12 md:grid-cols-3">
          {related.map((item) => (
            <li key={item.id}>
              <ProjectEntry
                project={{
                  ...item,
                  category: categoryLabels[item.category],
                  cover: <ProjectCover projectId={item.id} sizes="(min-width: 768px) 45vw, 130vw" />,
                }}
              />
            </li>
          ))}
        </ul>
      </Section>

      <ContactCTA
        title={`Questions about ${project.title}?`}
        description="I am happy to talk about the architecture, the trade-offs, or a collaboration."
      />
    </>
  );
}
