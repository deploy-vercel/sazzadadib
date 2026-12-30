// lib/structuredData.tsx
// schema.org data for search engines and academic indexers, built from the site's own content.

import React from 'react';
import { siteConfig } from './config/site';
import { educationData } from './data/profile';
import { experienceData } from './data/experience';
import { researchThreads } from './data/research';
import type { Project, Publication } from './types';

const personId = `${siteConfig.url}/#person`;

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': personId,
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  jobTitle: siteConfig.role,
  description: siteConfig.description,
  email: `mailto:${siteConfig.email}`,
  url: siteConfig.url,
  image: `${siteConfig.url}/myphoto.png`,
  sameAs: Object.values(siteConfig.links),
  address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: educationData.institution },
  worksFor: experienceData
    .filter((role) => !role.end)
    .map((role) => ({ '@type': 'Organization', name: role.organization })),
  knowsAbout: researchThreads.map((thread) => thread.name),
};

export function publicationJsonLd(publication: Publication) {
  const url = publication.links.arxiv ?? publication.links.doi;
  return {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    '@id': `${siteConfig.url}/publications#${publication.id}`,
    headline: publication.title,
    abstract: publication.abstract,
    author: publication.authors.map((name) => ({ '@type': 'Person', name })),
    datePublished: publication.posted,
    ...(url && { url, sameAs: url }),
  };
}

export function projectJsonLd(project: Project, image?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': project.demo ? 'WebApplication' : 'SoftwareSourceCode',
    name: project.title,
    description: project.description,
    url: project.demo ?? `${siteConfig.url}/projects/${project.id}`,
    author: { '@id': personId },
    ...(image && { image: `${siteConfig.url}${image}` }),
    ...(project.github && !project.githubPrivate && { codeRepository: project.github }),
    ...(project.demo && { applicationCategory: 'WebApplication', operatingSystem: 'Any' }),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps the payload from ever closing the script tag early
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
