// components/sections/ContactCTA.tsx

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

interface ContactCTAProps {
  title: string;
  description: React.ReactNode;
}

/**
 * The last span on every page: it starts at the margin and runs off the right edge, still
 * open. Its second column starts where the footer's does, 1.5rem past the split line.
 */
export function ContactCTA({ title, description }: ContactCTAProps) {
  return (
    <section id="get-in-touch" data-chapter="Get in touch" className="pt-4">
      <Reveal kind="wipe" className="ml-(--gutter)">
        <div className="field grid gap-10 py-14 pr-(--gutter) pl-6 lg:grid-cols-[calc(var(--split)+var(--gutter)*0.12+0.62rem)_minmax(0,1fr)] lg:items-end lg:gap-0 lg:py-20 lg:pl-8">
          <h2 className="type-section max-w-[13em] lg:pr-10">{title}</h2>
          <div>
            <p className="type-lead max-w-[26em]">{description}</p>
            <Button href="/contact" className="mt-7" icon={<ArrowRight size={18} strokeWidth={2} aria-hidden />}>
              Write to me
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
