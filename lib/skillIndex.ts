// lib/skillIndex.ts
// Builds the two-way index on the Skills page: every skill with the places it was used,
// and every project, paper and role with the skills that went into it.

import { experienceData } from './data/experience';
import { projectsData } from './data/projects';
import { publicationsData } from './data/publications';
import { skillsData } from './data/skills';

export interface Work {
  id: string;
  kind: 'Projects' | 'Papers' | 'Roles';
  title: string;
  href: string;
}

export interface IndexedSkill {
  name: string;
  usedIn: Work[];
}

export interface SkillIndex {
  categories: Array<{ id: string; name: string; skills: IndexedSkill[] }>;
  /** Everything that uses at least one of the skills */
  works: Work[];
}

export function getSkillIndex(): SkillIndex {
  const works: Array<Work & { technologies: string[] }> = [
    ...projectsData.map(({ id, title, technologies }) => ({
      id,
      kind: 'Projects' as const,
      title,
      href: `/projects/${id}`,
      technologies,
    })),
    ...publicationsData.map(({ id, shortTitle }) => ({
      id,
      kind: 'Papers' as const,
      title: shortTitle,
      href: `/publications#${id}`,
      technologies: [],
    })),
    ...experienceData.map(({ id, shortName, technologies }) => ({
      id,
      kind: 'Roles' as const,
      title: shortName,
      href: `/experience#${id}`,
      technologies,
    })),
  ];

  const categories = skillsData.map((group) => ({
    id: group.id,
    name: group.category,
    skills: group.skills.map((skill) => {
      const names = (skill.match ?? [skill.name]).map((name) => name.toLowerCase());
      const usedIn = works
        .filter(
          (work) =>
            skill.also?.includes(work.id) ||
            work.technologies.some((technology) => names.includes(technology.toLowerCase()))
        )
        .map(({ technologies: _, ...work }) => work);
      return { name: skill.name, usedIn };
    }),
  }));

  const used = new Set(categories.flatMap((group) => group.skills.flatMap((skill) => skill.usedIn.map((work) => work.id))));
  return {
    categories,
    works: works.filter((work) => used.has(work.id)).map(({ technologies: _, ...work }) => work),
  };
}
