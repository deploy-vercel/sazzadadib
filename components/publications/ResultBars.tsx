// components/publications/ResultBars.tsx

import React from 'react';
import type { ResultTable } from '@/lib/types';
import { cn } from '@/lib/utils';

/**
 * A paper's main result as a table that draws itself: every bar starts at zero, and only
 * his own method is highlighted.
 */
export function ResultBars({ result }: { result: ResultTable }) {
  const max = Math.max(...result.rows.map((row) => row.value));
  return (
    <table className="block w-full">
      <caption className="block text-left">
        <span className="block font-[560]">{result.title}</span>
        <span className="type-note mt-0.5 block text-soft">{result.caption}</span>
      </caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">Method</th>
          <th scope="col">Result</th>
        </tr>
      </thead>
      <tbody className="mt-5 grid gap-3">
        {result.rows.map((row) => (
          <tr key={row.label} className="block">
            <th scope="row" className={cn('type-note block text-left', row.own ? 'font-[560]' : 'font-normal text-soft')}>
              {row.label}
            </th>
            <td className="mt-0.5 flex items-center gap-2.5">
              <span
                className={cn('block h-4', row.own ? 'bg-now' : 'bg-line')}
                style={{ width: `calc((100% - 4.25rem) * ${(row.value / max).toFixed(4)})` }}
                aria-hidden
              />
              <span className={cn('leading-none tabular-nums', row.own ? 'font-[560]' : 'text-soft')}>
                {row.value}
                {result.unit}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
