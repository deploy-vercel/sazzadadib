// components/projects/ProjectGallery.tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { ProjectImage } from '@/lib/projectImages';
import { cn } from '@/lib/utils';

/** Enlarged pictures are wider than a phone's screen, and their content sits in the middle */
const startInTheMiddle = (pane: HTMLDivElement | null) => {
  if (pane) pane.scrollLeft = (pane.scrollWidth - pane.clientWidth) / 2;
};

/**
 * Screenshots as a strip of film: the large frame swipes and scrolls natively, the small
 * frames below jump to any of them, and a click opens the picture at full size.
 */
export function ProjectGallery({ images }: { images: ProjectImage[] }) {
  const stripRef = useRef<HTMLUListElement>(null);
  const viewerRef = useRef<HTMLDialogElement>(null);
  const settling = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [current, setCurrent] = useState(0);
  const [enlarged, setEnlarged] = useState(false);
  const image = images[current];
  const ratio = image.width / image.height;
  const several = images.length > 1;

  // Only the picture on show is exposed to assistive technology, so keyboard focus moves along
  // with it: after an arrow key, a swipe, or closing the viewer on another picture
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip?.contains(document.activeElement)) return;
    strip.children[current].querySelector('button')?.focus({ preventScroll: true });
  }, [current, enlarged]);

  const show = (index: number) => {
    const next = (index + images.length) % images.length;
    setCurrent(next);
    const strip = stripRef.current;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    strip?.scrollTo({ left: next * strip.clientWidth, behavior: calm ? 'instant' : 'smooth' });
  };

  /** Reads the position once the strip has come to rest, so the frames it passes are not shown */
  const follow = () => {
    clearTimeout(settling.current);
    settling.current = setTimeout(() => {
      const strip = stripRef.current;
      if (strip) setCurrent(Math.round(strip.scrollLeft / strip.clientWidth));
    }, 120);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (!several) return;
    if (event.key === 'ArrowRight') show(current + 1);
    else if (event.key === 'ArrowLeft') show(current - 1);
    else return;
    event.preventDefault();
  };

  return (
    <div onKeyDown={onKeyDown}>
      <ul
        ref={stripRef}
        onScroll={follow}
        className="flex snap-x snap-mandatory overflow-x-auto bg-well [scrollbar-width:none]"
      >
        {images.map((item, index) => (
          <li key={item.src} className="w-full shrink-0 snap-start" aria-hidden={index !== current}>
            <button
              type="button"
              tabIndex={index === current ? 0 : -1}
              onClick={() => {
                viewerRef.current?.showModal();
                setEnlarged(true);
              }}
              aria-label={`${item.alt}. Open full size`}
              className="relative block aspect-[2/1] w-full cursor-zoom-in!"
            >
              <Image
                src={item.src}
                alt=""
                fill
                sizes="(min-width: 1920px) 1840px, 96vw"
                className={item.width / item.height > 1.6 ? 'object-cover object-top' : 'object-contain p-3 lg:p-8'}
              />
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-start justify-between gap-6">
        <p aria-live="polite" className="max-w-[40em] pt-2 text-soft">
          {image.caption ?? image.alt}
        </p>
        {several && (
          <div className="flex shrink-0">
            <button type="button" onClick={() => show(current - 1)} aria-label="Previous picture" className="grid size-11 place-items-center">
              <ArrowLeft size={22} strokeWidth={1.75} aria-hidden />
            </button>
            <button type="button" onClick={() => show(current + 1)} aria-label="Next picture" className="-mr-2.5 grid size-11 place-items-center">
              <ArrowRight size={22} strokeWidth={1.75} aria-hidden />
            </button>
          </div>
        )}
      </div>

      {several && (
        <ul className="mt-5 flex gap-1 overflow-x-auto pb-1">
          {images.map((item, index) => (
            <li key={item.src} className="min-w-24 flex-1 basis-0 sm:max-w-48">
              <button
                type="button"
                onClick={() => show(index)}
                aria-label={`Show picture ${index + 1} of ${images.length}`}
                aria-current={index === current}
                className="group block w-full"
              >
                <span
                  className={cn(
                    'mb-1 block h-1 origin-left transition-transform duration-500 ease-out-quint',
                    index === current ? 'bg-now' : 'scale-x-0 bg-edge group-hover:scale-x-100'
                  )}
                />
                <span className={cn('relative block aspect-[8/5] overflow-hidden bg-well', index !== current && 'grayscale')}>
                  <Image src={item.src} alt="" fill sizes="192px" className="object-cover object-top" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={viewerRef}
        aria-label={image.alt}
        onClose={() => setEnlarged(false)}
        onClick={(event) => {
          // A click on the backdrop lands on the dialog element itself
          if (event.target === event.currentTarget) viewerRef.current?.close();
        }}
        className="deep m-auto max-h-[94dvh] max-w-[96vw] overflow-hidden"
      >
        <div className="flex items-center justify-between gap-6 pr-1 pl-4">
          <p className="type-note pt-0.5">{image.caption ?? image.alt}</p>
          <div className="flex shrink-0">
            {several && (
              <>
                <button type="button" onClick={() => show(current - 1)} aria-label="Previous picture" className="grid size-11 place-items-center">
                  <ArrowLeft size={20} strokeWidth={1.75} aria-hidden />
                </button>
                <button type="button" onClick={() => show(current + 1)} aria-label="Next picture" className="grid size-11 place-items-center">
                  <ArrowRight size={20} strokeWidth={1.75} aria-hidden />
                </button>
              </>
            )}
            <button type="button" onClick={() => viewerRef.current?.close()} aria-label="Close" className="grid size-11 place-items-center">
              <X size={20} strokeWidth={1.75} aria-hidden />
            </button>
          </div>
        </div>
        {/* Screenshots fill the screen, small upright pictures keep their own size. On phones
            both are larger than the screen and can be panned. */}
        {enlarged && (
          <div
            key={image.src}
            ref={startInTheMiddle}
            tabIndex={0}
            className="max-h-[calc(94dvh-2.75rem)] overflow-auto overscroll-contain"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 768px) 96vw, 210vw"
              className={cn(
                'block h-auto max-w-none',
                ratio > 1.2
                  ? 'w-[calc(62dvh*var(--ratio))] md:w-[min(96vw,calc((94dvh-2.75rem)*var(--ratio)))]'
                  : 'w-[170vw] md:w-[min(96vw,var(--own-width))]'
              )}
              style={{ '--ratio': ratio, '--own-width': `${image.width}px` } as React.CSSProperties}
            />
          </div>
        )}
      </dialog>
    </div>
  );
}
