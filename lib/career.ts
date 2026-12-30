// lib/career.ts
// Turns the dates in lib/data into positions on a time axis, from 0 (the start of the
// axis) to 1 (today). Roles without an end date run all the way to 1.

import { educationData } from './data/profile';
import { experienceData } from './data/experience';
import { publicationsData } from './data/publications';
import { endToYears, toYears } from './time';
import type { ISODate } from './types';

export interface AxisSpan {
  id: string;
  title: string;
  detail: string;
  href: string;
  start: ISODate;
  end?: ISODate;
  from: number;
  to: number;
}

export interface AxisEvent {
  id: string;
  title: string;
  href: string;
  date: ISODate;
  at: number;
}

export interface CareerAxis {
  years: Array<{ year: number; at: number }>;
  study: AxisSpan;
  roles: AxisSpan[];
  papers: AxisEvent[];
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** `since` moves the left edge of the axis; anything earlier is cut off there. */
export function getCareerAxis(now: ISODate, since: ISODate = educationData.start): CareerAxis {
  const first = toYears(since);
  const last = toYears(now);
  const place = (years: number) => clamp((years - first) / (last - first));

  const years: CareerAxis['years'] = [];
  for (let year = Math.ceil(first); year <= Math.floor(last); year++) {
    years.push({ year, at: place(year) });
  }

  const span = (item: Pick<AxisSpan, 'id' | 'title' | 'detail' | 'start' | 'end'>): AxisSpan => ({
    ...item,
    href: `/experience#${item.id}`,
    from: place(toYears(item.start)),
    to: item.end ? place(endToYears(item.end)) : 1,
  });

  return {
    years,
    study: span({
      id: educationData.id,
      title: 'B.Sc. Computer Science and Engineering',
      detail: educationData.institution,
      start: educationData.start,
      end: educationData.end,
    }),
    roles: experienceData
      .map((role) =>
        span({ id: role.id, title: role.shortName, detail: role.role, start: role.start, end: role.end })
      )
      .sort((a, b) => a.from - b.from),
    papers: publicationsData
      .map((paper) => ({
        id: paper.id,
        title: paper.shortTitle,
        href: `/publications#${paper.id}`,
        date: paper.posted,
        at: place(toYears(paper.posted)),
      }))
      .sort((a, b) => a.at - b.at),
  };
}
