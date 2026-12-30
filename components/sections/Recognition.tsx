// components/sections/Recognition.tsx

import React from 'react';
import { SmartLink } from '@/components/ui/SmartLink';
import { recognitionData } from '@/lib/data/recognition';

/** Competition results. The placements carry the weight, so they are set largest. */
export function Recognition() {
  return (
    <ul className="ruled">
      {recognitionData.map((item) => (
        <li key={item.id} className="split-grid gap-y-5 py-7 lg:py-9">
          <div className="lg:pr-12">
            <h3 className="type-item">
              {item.href ? (
                <SmartLink href={item.href} className="link marker">
                  {item.event}
                </SmartLink>
              ) : (
                item.event
              )}
            </h3>
            <p className="mt-2 max-w-[36em] text-soft">
              {item.work}. {item.host}, {item.year}.
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-4">
            <div className="flex flex-col-reverse justify-end">
              <dt className="mt-1.5 text-soft">{item.field}</dt>
              <dd className="type-item">{item.result}</dd>
            </div>
            {item.placements.map((placement) => (
              <div key={placement.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1.5 text-soft">{placement.label}</dt>
                <dd className="type-item">{placement.value}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  );
}
