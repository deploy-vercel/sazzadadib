// components/layout/Navbar.tsx
'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { navLinks, profileLinks, siteConfig } from '@/lib/config/site';
import { cn } from '@/lib/utils';
import { SmartLink } from '@/components/ui/SmartLink';
import { TextLink } from '@/components/ui/TextLink';
import { ChapterBar } from './ChapterBar';
import { Mark } from './Mark';
import { ThemeToggle } from './ThemeToggle';
import { useChapters } from './useChapters';

/** Pages that open with a colour field under the right half of the header */
const FIELD_ROUTES = ['/', '/contact'];
/** Pages that open on the dark surface, so the header is right before anything is measured */
const DEEP_ROUTES = ['/experience'];

const isActive = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

export function Navbar() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDialogElement>(null);
  const { barRef, chapters, current, scrolled, overDeep } = useChapters(pathname);
  const overField = FIELD_ROUTES.includes(pathname) && !scrolled;

  useEffect(() => {
    menuRef.current?.close();
  }, [pathname]);

  return (
    <header
      style={{ viewTransitionName: 'site-header' }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 text-ink transition-colors duration-300',
        (overDeep ?? DEEP_ROUTES.includes(pathname)) && 'deep',
        overField ? 'bg-paper md:bg-transparent' : 'bg-paper'
      )}
    >
      <div className="grid h-(--header) grid-cols-[minmax(0,1fr)_auto] nav:grid-cols-[var(--split)_minmax(0,1fr)]">
        <div className="flex min-w-0 items-center gap-3 pl-(--gutter)">
          <Link href="/" className="group flex shrink-0 items-center gap-3 py-2 text-[1.125rem] leading-none font-[580]">
            <Mark className="size-6" />
            <span className="marker translate-y-px">{siteConfig.shortName}</span>
            <span className="sr-only">, home</span>
          </Link>
          <span
            aria-hidden
            className={cn(
              'type-note translate-y-px truncate leading-none text-soft transition-[color,opacity] duration-300',
              scrolled && chapters.length > 1 ? 'opacity-100' : 'opacity-0'
            )}
          >
            {chapters[current]?.label}
          </span>
        </div>

        {/* Wide screens */}
        <div
          className={cn(
            'hidden items-center justify-between pr-[calc(var(--gutter)-0.5rem)] pl-6 text-[1.0625rem] nav:flex',
            overField && 'text-on-now'
          )}
        >
          <nav aria-label="Main" className="flex flex-1 items-center justify-between gap-2 pr-4 2xl:max-w-[36rem]">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  data-marked={active && !overField}
                  className={cn('marker px-1 pt-1 pb-0.5 leading-none', active ? 'font-[580]' : 'font-[460]')}
                >
                  {link.label}
                </Link>
              );
            })}
            <SmartLink href={siteConfig.cvPath} className="marker px-1 pt-1 pb-0.5 leading-none font-[460]">
              CV
            </SmartLink>
          </nav>
          <ThemeToggle />
        </div>

        {/* Narrow screens */}
        <div className={cn('flex items-center pr-[calc(var(--gutter)-0.625rem)] nav:hidden', overField && 'md:text-on-now')}>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => menuRef.current?.showModal()}
            aria-haspopup="dialog"
            aria-label="Open menu"
            className="grid size-11 place-items-center"
          >
            <Menu size={24} strokeWidth={1.75} aria-hidden />
          </button>
        </div>
      </div>

      <ChapterBar
        barRef={barRef}
        chapters={chapters}
        current={current}
        className={cn('absolute inset-x-0 top-full transition-opacity duration-300', !scrolled && 'invisible opacity-0')}
      />

      <dialog
        ref={menuRef}
        aria-label="Menu"
        className="sheet field m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto"
      >
        <div className="flex min-h-full flex-col justify-between gap-10 px-(--gutter) pb-8">
          <div>
            <div className="flex h-(--header) items-center justify-between">
              <span className="flex items-center gap-3 text-[1.125rem] leading-none font-[580]">
                <Mark className="size-6" />
                <span className="translate-y-px">{siteConfig.shortName}</span>
              </span>
              <button
                type="button"
                onClick={() => menuRef.current?.close()}
                aria-label="Close menu"
                className="-mr-2.5 grid size-11 place-items-center"
              >
                <X size={24} strokeWidth={1.75} aria-hidden />
              </button>
            </div>
            <nav aria-label="Main" className="mt-6">
              <ul>
                {[{ href: '/', label: 'Home' }, ...navLinks].map((link) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => menuRef.current?.close()}
                        aria-current={active ? 'page' : undefined}
                        className="block py-1"
                      >
                        <span className="type-section marker inline-block px-1 pt-1" data-marked={active}>
                          {link.label}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <TextLink href={siteConfig.cvPath} arrow>
              Download CV
            </TextLink>
            {profileLinks.map((link) => (
              <TextLink key={link.href} href={link.href} arrow>
                {link.label}
              </TextLink>
            ))}
          </div>
        </div>
      </dialog>
    </header>
  );
}
