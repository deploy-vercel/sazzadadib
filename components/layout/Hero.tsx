// components/layout/Hero.tsx

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { TextLink } from '@/components/ui/TextLink';
import { CareerAxis, CareerAxisVertical } from '@/components/timeline/CareerAxis';
import { siteConfig } from '@/lib/config/site';
import { getCareerAxis } from '@/lib/career';
import { today } from '@/lib/time';

const HEADLINE = [siteConfig.displayName, ...siteConfig.headline];

/**
 * Online action localization marks when things start and end while a stream is still
 * running. The hero draws a career the same way: finished spans stop, current roles keep
 * going, and they flow into the field he is standing in, which is the present.
 */
export function Hero() {
  const axis = getCareerAxis(today());

  return (
    <section
      id="introduction"
      data-chapter="Introduction"
      className="md:grid md:min-h-[min(100svh,50rem)] md:grid-cols-[var(--split)_minmax(0,1fr)] lg:min-h-[clamp(39rem,100svh,72rem)]"
    >
      <div className="flex flex-col justify-between px-(--gutter) pt-[calc(var(--header)+clamp(1.25rem,4svh,3.25rem))] md:pr-0 md:pb-7">
        <div>
          <h1 className="type-hero -ml-[0.04em]">
            {HEADLINE.map((line, index) => (
              <span
                key={line}
                className="rise-in block"
                style={{ '--delay': `${index * 70}ms` } as React.CSSProperties}
              >
                {line}{' '}
              </span>
            ))}
          </h1>

          <div className="fade-in" style={{ '--delay': '180ms' } as React.CSSProperties}>
            <p className="type-lead mt-[clamp(1.25rem,3svh,2.25rem)] max-w-[36em] md:pr-10">
              AI researcher and engineer in Dhaka. Building a real-time talking head at Robot Bulls, and
              researching online video understanding and efficient language models at MILAB, North South
              University.
            </p>
            <div className="mt-[clamp(1.25rem,3svh,2.25rem)] flex flex-wrap items-center gap-x-7 gap-y-3">
              <Button href="/publications" icon={<ArrowRight size={18} strokeWidth={2} aria-hidden />}>
                Read the research
              </Button>
              <TextLink href="/projects" arrow>
                See the projects
              </TextLink>
              <TextLink href={siteConfig.cvPath} arrow>
                Download CV
              </TextLink>
            </div>
          </div>
        </div>

        <CareerAxis axis={axis} className="mt-10 hidden md:block" />
        <Reveal className="mt-14 md:hidden">
          <CareerAxisVertical axis={axis} />
        </Reveal>
      </div>

      <div className="field relative overflow-hidden">
        <p className="fade-in type-note relative z-10 mx-(--gutter) max-w-[17rem] pt-5 leading-[1.3] md:mx-6 md:max-w-[15rem] md:pt-[calc(var(--header)+clamp(1.25rem,4svh,3.25rem)+0.35rem)]">
          Open to PhD positions, research collaborations and AI engineering roles.{' '}
          <TextLink href="/contact" className="font-[560]">
            Get in touch
          </TextLink>
        </p>
        <Image
          src="/portrait.webp"
          alt={`Portrait of ${siteConfig.displayName}`}
          width={1500}
          height={1494}
          preload
          sizes="(min-width: 768px) 56vw, 110vw"
          className="mt-1 -ml-[4%] w-[108%] max-w-none md:absolute md:bottom-0 md:left-[52%] md:mt-0 md:ml-0 md:w-[min(124%,84svh)] md:-translate-x-1/2"
        />
      </div>
    </section>
  );
}
