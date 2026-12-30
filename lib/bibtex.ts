// lib/bibtex.ts

import type { Publication } from './types';

/** A ready-to-paste BibTeX entry, built from the same data as the page. */
export function toBibtex(paper: Publication): string {
  const lastName = paper.authors[0].split(' ').at(-1)!.toLowerCase();
  const key = `${lastName}${paper.year}${paper.shortTitle.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
  const doi = paper.links.doi?.replace('https://doi.org/', '');

  const fields: Array<[string, string | undefined]> = [
    ['title', `{${paper.title}}`],
    ['author', paper.authors.join(' and ')],
    ['year', String(paper.year)],
    ['eprint', paper.arxiv?.id],
    ['archivePrefix', paper.arxiv && 'arXiv'],
    ['primaryClass', paper.arxiv?.primaryClass],
    ['doi', doi],
    ['url', paper.links.arxiv ?? paper.links.doi],
    ['note', paper.status === 'accepted' ? `Accepted at ${paper.venue}` : paper.venue],
  ];
  const body = fields.filter(([, value]) => value).map(([name, value]) => `  ${name} = {${value}}`);
  return `@misc{${key},\n${body.join(',\n')}\n}`;
}
