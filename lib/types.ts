// lib/types.ts

/** ISO month ("2025-04") or day ("2025-08-18"). Every time axis on the site is drawn from these. */
export type ISODate = string;

export interface Profile {
  name: string;
  title: string;
  email: string;
  location: string;
  linkedin: string;
  github: string;
  scholar: string;
  /** Opening line of the About page */
  introduction: string;
  /** First-person narrative; each paragraph can carry a margin note */
  bio: BioParagraph[];
}

export interface BioParagraph {
  text: string;
  note?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  start: ISODate;
  end: ISODate;
  location: string;
  cgpa: string;
  honours: string;
  scholarship: string;
  thesis: {
    title: string;
    summary: string;
    supervisor: string;
    projectId: string;
  };
}

export interface Principle {
  title: string;
  body: string;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  /** Name used where space is tight, such as the time axis */
  shortName: string;
  type: 'industry' | 'research';
  location: string;
  start: ISODate;
  /** Leave out while the role is ongoing */
  end?: ISODate;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export type ProjectCategory = 'ai' | 'web' | 'ml' | 'fullstack';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  /** One or two sentences, used on listing pages and in search results */
  description: string;
  /** Opening paragraph of the case study */
  overview: string;
  /** Where the project came from, when that is documented */
  context?: string;
  features: string[];
  technologies: string[];
  category: ProjectCategory;
  github?: string;
  /** Set when the repository is not publicly reachable, so no dead link is shown */
  githubPrivate?: boolean;
  demo?: string;
  /** Each problem next to what was done about it */
  approach: Array<{ problem: string; response: string }>;
  /** Documented results only */
  results?: Array<{ value: string; label: string }>;
  featured: boolean;
}

export type ThreadId = 'video' | 'efficiency' | 'speech' | 'conversation';

export interface Publication {
  id: string;
  /** The name the paper goes by, e.g. "DUGO" */
  shortTitle: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  /** Date the paper was posted; places it on the time axis */
  posted: ISODate;
  status: 'accepted' | 'published' | 'under-review';
  thread: ThreadId;
  /** Plain-language account of the contribution */
  summary: string;
  abstract: string;
  /** Main reported result, copied from the paper's own tables */
  result?: ResultTable;
  arxiv?: { id: string; primaryClass: string };
  links: {
    arxiv?: string;
    github?: string;
    pdf?: string;
    doi?: string;
    project?: string;
  };
}

export interface ResultTable {
  title: string;
  /** Says what is measured and which direction is better */
  caption: string;
  unit?: string;
  rows: Array<{ label: string; value: number; own?: boolean }>;
}

export interface ResearchThread {
  id: ThreadId;
  name: string;
  question: string;
  description: string;
  /** Projects and roles that belong to the thread; papers are matched by their own `thread` */
  projectIds: string[];
  experienceIds: string[];
}

export interface Recognition {
  id: string;
  event: string;
  host: string;
  year: number;
  result: string;
  field?: string;
  placements: Array<{ value: string; label: string }>;
  work: string;
  /** Where to read more on this site */
  href?: string;
}

export interface Skill {
  name: string;
  /** Strings to look for in `technologies` lists; defaults to the skill's own name */
  match?: string[];
  /** Ids of projects, roles or papers that use it but do not list it */
  also?: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  skills: Skill[];
}

export interface Reference {
  name: string;
  title: string;
  institution: string;
  email: string;
}
