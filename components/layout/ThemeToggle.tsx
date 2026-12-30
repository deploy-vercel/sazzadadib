// components/layout/ThemeToggle.tsx
'use client';

import React, { useSyncExternalStore } from 'react';
import { cn } from '@/lib/utils';

type Theme = 'light' | 'dark';

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

const readTheme = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
}

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore<Theme | null>(subscribe, readTheme, () => null);
  const next: Theme = theme === 'dark' ? 'light' : 'dark';

  const toggle = () => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm || !document.startViewTransition) {
      applyTheme(next);
      return;
    }
    document.startViewTransition(() => applyTheme(next));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme ? `Switch to ${next} theme` : 'Switch theme'}
      className={cn('group grid size-10 place-items-center', className)}
    >
      <svg
        viewBox="0 0 20 20"
        className="size-5 transition-transform duration-500 ease-out-quint group-hover:rotate-180"
        aria-hidden
      >
        <circle cx="10" cy="10" r="7.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 2.25a7.75 7.75 0 0 1 0 15.5z" fill="currentColor" />
      </svg>
    </button>
  );
}
