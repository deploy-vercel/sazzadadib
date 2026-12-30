// components/layout/useChapters.ts
'use client';

import { useEffect, useRef, useState } from 'react';

/** The header takes on the surface that touches its lower edge, in px from the top */
const HEADER_LINE = 66;

export interface Chapter {
  id: string;
  label: string;
  /** Position within the page, from 0 to 1 */
  start: number;
  end: number;
  /** Set for sections on the dark surface, so the header can match */
  deep: boolean;
}

/**
 * Finds every section marked with `data-chapter` on the current page and follows the
 * reader through them. The reading point moves from the top of the first screen to the
 * bottom of the last one, so every chapter gets its turn, however short it is.
 *
 * Progress is written straight to a CSS variable (`--p`) on the returned ref; React only
 * re-renders when the current chapter changes.
 */
export function useChapters(pathname: string) {
  const barRef = useRef<HTMLDivElement>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [current, setCurrent] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  /** null until the page has been measured */
  const [overDeep, setOverDeep] = useState<boolean | null>(null);

  useEffect(() => {
    const main = document.getElementById('main-content');
    if (!main) return;

    let measured: Chapter[] = [];
    let frame = 0;

    const follow = () => {
      frame = 0;
      const page = document.documentElement.scrollHeight;
      const range = Math.max(1, page - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / range));
      const point = (window.scrollY + window.innerHeight * progress) / page;

      barRef.current?.style.setProperty('--p', String(point));
      setScrolled(window.scrollY > 24);
      const index = measured.findIndex((chapter) => point < chapter.end);
      setCurrent(index === -1 ? Math.max(0, measured.length - 1) : index);
      const edge = (window.scrollY + HEADER_LINE) / page;
      setOverDeep(measured.some((chapter) => chapter.deep && edge >= chapter.start && edge < chapter.end));
    };

    const measure = () => {
      const page = document.documentElement.scrollHeight;
      const sections = [...main.querySelectorAll<HTMLElement>('[data-chapter]')];
      measured = sections.map((section) => {
        const box = section.getBoundingClientRect();
        const top = box.top + window.scrollY;
        return {
          id: section.id,
          label: section.dataset.chapter ?? '',
          start: top / page,
          end: (top + box.height) / page,
          deep: section.classList.contains('deep'),
        };
      });
      // The footer belongs to the last chapter
      if (measured.length > 0) measured[measured.length - 1].end = 1;
      setChapters(measured);
      follow();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(follow);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(main);
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return { barRef, chapters, current, scrolled, overDeep };
}
