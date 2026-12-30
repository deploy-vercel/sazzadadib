// components/timeline/CareerAxis.tsx

import React from 'react';
import { SmartLink } from '@/components/ui/SmartLink';
import type { AxisSpan, CareerAxis as Axis } from '@/lib/career';
import { formatMonth, formatSpan } from '@/lib/time';

type Vars = React.CSSProperties & Record<`--${string}`, string | number>;

const span = (item: AxisSpan): Vars => ({ '--f0': item.from, '--f1': item.to });

/**
 * The horizontal axis in the hero. Finished spans are neutral and stop at their end date;
 * current ones are marigold and run into the colour field at the right edge, which is now.
 */
export function CareerAxis({ axis, className }: { axis: Axis; className?: string }) {
  return (
    <div className={className}>
      <div className="axis @container relative type-note leading-none">
        <span className="axis-playhead absolute inset-y-0 w-0.5 bg-ink" aria-hidden />

        <div className="relative h-6" aria-hidden>
          {axis.years.map(({ year, at }) => (
            <span
              key={year}
              className="absolute top-0 h-2 border-l border-edge pl-1.5 text-[0.875rem] text-soft tabular-nums"
              style={{ left: `${at * 100}%` }}
            >
              {year}
            </span>
          ))}
        </div>

        <ul className="grid gap-1.5">
          <li className="relative h-8.5">
            <span
              className="axis-bar absolute inset-y-0 bg-well"
              style={{ ...span(axis.study), left: `${axis.study.from * 100}%`, width: `${(axis.study.to - axis.study.from) * 100}%` }}
              aria-hidden
            />
            <SmartLink
              href={axis.study.href}
              className="axis-item group absolute inset-y-0 left-0 flex items-center gap-2 px-3 whitespace-nowrap"
              style={span(axis.study)}
            >
              <span className="marker font-[560]">{axis.study.title}</span>
              <span className="hidden text-soft @[38rem]:inline">{axis.study.detail}</span>
              <span className="sr-only">, {formatSpan(axis.study.start, axis.study.end)}</span>
            </SmartLink>
          </li>

          {axis.roles.map((role) => (
            <li key={role.id} className="relative h-8.5">
              <span
                className="axis-bar absolute inset-y-0 bg-now"
                // one extra pixel, so there is no seam where the bar meets the field
                style={{ ...span(role), left: `${role.from * 100}%`, width: `calc(${(role.to - role.from) * 100}% + 1px)` }}
                aria-hidden
              />
              <SmartLink
                href={role.href}
                className="axis-item group absolute inset-y-0 flex items-center gap-2 pr-3 whitespace-nowrap"
                style={{ ...span(role), right: `${(1 - role.from) * 100}%` }}
              >
                <span className="marker font-[560]">{role.title}</span>
                <span className="text-soft">{role.detail}</span>
              </SmartLink>
              <span
                className="axis-item @container absolute inset-y-0 right-0 text-on-now"
                style={{ ...span(role), left: `${role.from * 100}%` }}
              >
                <span className="hidden h-full items-center pl-3 whitespace-nowrap @[8.5rem]:flex">
                  since {formatMonth(role.start)}
                </span>
              </span>
            </li>
          ))}

          <li className="relative h-8.5">
            <span
              className="axis-item absolute inset-y-0 flex items-center gap-2 pr-4 whitespace-nowrap"
              style={{ '--f0': axis.papers[0].at, right: `${(1 - axis.papers[0].at) * 100}%` } as Vars}
            >
              <span className="font-[560]">Papers and preprints</span>
              <span className="hidden text-soft @[46rem]:inline">
                {axis.papers.map((paper, index) => (
                  <React.Fragment key={paper.id}>
                    {index > 0 && ', '}
                    <SmartLink href={paper.href} className="marker py-1">
                      {paper.title}
                    </SmartLink>
                  </React.Fragment>
                ))}
              </span>
            </span>
            {/* Papers posted close together leave little room, so the names above are the
                links for keyboards and screen readers; these repeat them for the mouse */}
            {axis.papers.map((paper) => (
              <SmartLink
                key={paper.id}
                href={paper.href}
                tabIndex={-1}
                aria-hidden
                className="axis-item group absolute inset-y-0 grid w-5 -translate-x-1/2 place-items-center hover:z-10"
                style={{ '--f0': paper.at, left: `${paper.at * 100}%` } as Vars}
              >
                <span className="size-2.5 bg-ink transition-transform duration-300 group-hover:scale-150" />
                <span className="pointer-events-none absolute right-0 bottom-full bg-ink px-2 pt-1.5 pb-1 whitespace-nowrap text-paper opacity-0 transition-opacity group-hover:opacity-100">
                  {paper.title}, {formatMonth(paper.date)}
                </span>
              </SmartLink>
            ))}
          </li>
        </ul>
      </div>
    </div>
  );
}

/**
 * The same axis turned on its side for narrow screens: time runs down the page, and the
 * current roles pour into the colour field below.
 */
export function CareerAxisVertical({ axis, className }: { axis: Axis; className?: string }) {
  const columns = [
    { item: axis.study, left: 15 },
    ...axis.roles.map((item, index) => ({ item, left: 46 + index * 27 })),
  ];

  return (
    <div className={className}>
      <div className="axis relative h-[21rem] type-note leading-[1.2]">
        {axis.years.map(({ year, at }) => (
          <span
            key={year}
            className="absolute left-0 w-full border-t border-line pt-1 text-[0.8125rem] leading-none text-soft tabular-nums"
            style={{ top: `${at * 100}%` }}
            aria-hidden
          >
            {year}
          </span>
        ))}

        <ul>
          {columns.map(({ item, left }) => {
            const isCurrent = !item.end;
            return (
              <li key={item.id}>
                <span
                  data-axis="y"
                  className={`axis-bar absolute w-8 ${isCurrent ? 'bg-now' : 'bg-well'}`}
                  style={{ ...span(item), left: `${left}%`, top: `${item.from * 100}%`, height: `calc(${(item.to - item.from) * 100}% + ${isCurrent ? 1 : 0}px)` }}
                  aria-hidden
                />
                <SmartLink
                  href={item.href}
                  className="axis-item absolute block bg-paper"
                  style={
                    isCurrent
                      ? {
                          ...span(item),
                          left: `${left}%`,
                          bottom: `calc(${(1 - item.from) * 100}% + 0.4rem)`,
                          width: `min(6.75rem, ${100 - left}%)`,
                        }
                      : { ...span(item), left: `calc(${left}% + 2.6rem)`, top: 0, width: '10rem' }
                  }
                >
                  <span className="block font-[560]">{isCurrent ? item.title : 'B.Sc. Computer Science'}</span>
                  <span className="block text-soft">{item.detail}</span>
                  <span className="sr-only">, {formatSpan(item.start, item.end)}</span>
                </SmartLink>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
