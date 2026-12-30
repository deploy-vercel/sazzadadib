// components/skills/SkillIndex.tsx
'use client';

import React, { useState } from 'react';
import { SmartLink } from '@/components/ui/SmartLink';
import type { SkillIndex as Index, Work } from '@/lib/skillIndex';
import { cn } from '@/lib/utils';

const KINDS: Array<Work['kind']> = ['Projects', 'Papers', 'Roles'];

/**
 * An index that reads both ways: each skill lists where it was used, and picking a
 * project, paper or role marks everything that went into it.
 */
export function SkillIndex({ categories, works }: Index) {
  const [selected, setSelected] = useState<string | null>(null);
  const work = works.find((item) => item.id === selected);
  const count = categories
    .flatMap((group) => group.skills)
    .filter((skill) => skill.usedIn.some((item) => item.id === selected)).length;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-x-12 lg:grid-cols-[14rem_minmax(0,1fr)] xl:grid-cols-[17rem_minmax(0,1fr)]">
      <div className="sticky top-(--header) z-10 -mx-(--gutter) self-start border-b border-line bg-paper lg:static lg:mx-0 lg:h-full lg:border-0">
        <div
          role="group"
          aria-label="Mark the skills used in"
          className="flex gap-x-6 overflow-x-auto px-(--gutter) py-4 [scrollbar-width:none] lg:sticky lg:top-(--header) lg:max-h-[calc(100svh-var(--header))] lg:-ml-1 lg:flex-col lg:gap-5 lg:overflow-y-auto lg:pr-0 lg:pl-1 lg:py-8"
        >
          {KINDS.map((kind) => (
            <div key={kind} className="flex shrink-0 items-baseline gap-x-4 lg:block">
              <p className="type-note text-soft lg:mb-1.5">{kind}</p>
              <ul className="flex gap-x-4 lg:block">
                {works
                  .filter((item) => item.kind === kind)
                  .map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-pressed={item.id === selected}
                        onClick={(event) => {
                          setSelected(item.id === selected ? null : item.id);
                          event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' });
                        }}
                        className="group py-1 text-left whitespace-nowrap lg:py-[0.2rem]"
                      >
                        <span data-marked={item.id === selected} className="marker -mx-1 px-1 pt-0.5">
                          {item.title}
                        </span>
                      </button>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p aria-live="polite" className="sr-only">
          {work && `${count} skills used in ${work.title} are marked.`}
        </p>
        {categories.map((group) => (
          <section key={group.id} aria-labelledby={group.id} className="border-t border-line pt-7 pb-14 lg:pt-8 lg:pb-20">
            <h2 id={group.id} className="type-item mb-7">
              {group.name}
            </h2>
            <ul className="grid gap-x-(--gutter) gap-y-7 sm:grid-cols-2 xl:grid-cols-3">
              {group.skills.map((skill) => {
                const marked = skill.usedIn.some((item) => item.id === selected);
                return (
                  <li key={skill.name}>
                    <h3
                      className={cn(
                        'type-lead leading-[1.2]! transition-colors duration-300',
                        selected && !marked ? 'font-[420]! text-soft' : 'font-[560]!'
                      )}
                    >
                      <span data-marked={marked} className="marker pointer-events-none -mx-1 px-1 pt-0.5">
                        {skill.name}
                      </span>
                    </h3>
                    {skill.usedIn.length > 0 && (
                      <p className="type-note mt-1 max-w-[24em] text-soft">
                        {skill.usedIn.map((item, index) => (
                          <React.Fragment key={item.id}>
                            {index > 0 && ', '}
                            <SmartLink href={item.href} className="marker">
                              {item.title}
                            </SmartLink>
                          </React.Fragment>
                        ))}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
