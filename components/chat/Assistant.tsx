// components/chat/Assistant.tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

// The conversation is only downloaded when somebody is about to open it
const loadPanel = () => import('./ChatPanel').then((module) => module.ChatPanel);
const ChatPanel = dynamic(loadPanel, { ssr: false });

const LABEL = 'Ask about my work';

/** The assistant's button in the corner of every page, and the panel it opens. */
export function Assistant() {
  const [open, setOpen] = useState(false);
  const [wanted, setWanted] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // On phones the panel covers the page, so following a link from an answer closes it
  useEffect(() => {
    if (!window.matchMedia('(min-width: 40rem)').matches) setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const read = () => setAtTop(window.scrollY < 24);
    read();
    window.addEventListener('scroll', read, { passive: true });
    return () => window.removeEventListener('scroll', read);
  }, []);

  // The opening screen of the home page keeps a place for the label. Anywhere else it would
  // cover the content, so only the icon stays and the label comes out on hover and focus
  const labelled = pathname === '/' && atTop;

  const close = () => {
    setOpen(false);
    launcherRef.current?.focus({ preventScroll: true });
  };

  return (
    <div className="print:hidden">
      <button
        ref={launcherRef}
        type="button"
        aria-label={LABEL}
        aria-haspopup="dialog"
        aria-expanded={open}
        onPointerEnter={() => void loadPanel()}
        onFocus={() => void loadPanel()}
        onClick={() => {
          setWanted(true);
          setOpen(true);
        }}
        style={{ viewTransitionName: 'site-chat' }}
        className={cn(
          'group marker fixed right-(--gutter) bottom-5 z-40 flex h-12 items-center border border-edge bg-raised px-3.25 leading-none font-[520] text-ink',
          open && 'pointer-events-none opacity-0'
        )}
      >
        <MessageSquare size={20} strokeWidth={1.75} aria-hidden />
        <span
          className={cn(
            'grid transition-[grid-template-columns] duration-300 ease-out-quint group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] max-sm:hidden',
            labelled ? 'grid-cols-[1fr]' : 'grid-cols-[0fr]'
          )}
        >
          <span className="min-w-0 overflow-hidden">
            <span className="block translate-y-px py-1 pr-0.75 pl-2.5 whitespace-nowrap">{LABEL}</span>
          </span>
        </span>
      </button>
      {wanted && <ChatPanel open={open} onClose={close} />}
    </div>
  );
}
