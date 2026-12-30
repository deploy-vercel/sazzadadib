// lib/time.ts
// Date helpers shared by the time axes and every "from – to" label on the site.

import type { ISODate } from './types';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function split(date: ISODate) {
  const [year, month = 1, day = 1] = date.split('-').map(Number);
  return { year, month, day };
}

export const today = (): ISODate => new Date().toISOString().slice(0, 10);

/** "2025-04" becomes 2025.25: precise enough to place a date on an axis marked in years. */
export function toYears(date: ISODate): number {
  const { year, month, day } = split(date);
  return year + (month - 1) / 12 + (day - 1) / 365;
}

/** Like toYears, but a bare month runs to its last day, so a span covers its final month. */
export function endToYears(date: ISODate): number {
  return date.length === 7 ? toYears(date) + 1 / 12 : toYears(date);
}

export function formatMonth(date: ISODate, style: 'long' | 'short' = 'long'): string {
  const { year, month } = split(date);
  const name = MONTHS[month - 1];
  return `${style === 'short' ? name.slice(0, 3) : name} ${year}`;
}

export function formatDay(date: ISODate): string {
  const { year, month, day } = split(date);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

/** "April 2025 to now" or "September 2021 to December 2025" */
export function formatSpan(start: ISODate, end?: ISODate, style: 'long' | 'short' = 'long'): string {
  return `${formatMonth(start, style)} to ${end ? formatMonth(end, style) : 'now'}`;
}

/** Counts both the first and the last month, e.g. "1 year 9 months". */
export function formatDuration(start: ISODate, end: ISODate): string {
  const from = split(start);
  const to = split(end);
  const total = (to.year - from.year) * 12 + (to.month - from.month) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? '' : 's'}`;
  return [years && plural(years, 'year'), months && plural(months, 'month')].filter(Boolean).join(' ');
}
