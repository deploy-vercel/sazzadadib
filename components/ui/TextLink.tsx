// components/ui/TextLink.tsx

import React from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SmartLink } from './SmartLink';

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** Standalone links carry an arrow that says where they lead; inline links do not */
  arrow?: boolean;
}

export function TextLink({ href, children, className, arrow = false }: TextLinkProps) {
  const Arrow = href.endsWith('.pdf') ? ArrowDown : href.startsWith('http') ? ArrowUpRight : ArrowRight;
  return (
    <SmartLink
      href={href}
      className={cn('link marker', arrow && 'inline-flex items-center gap-1.5 py-1 font-[520]', className)}
    >
      {children}
      {arrow && <Arrow size="1.05em" strokeWidth={1.9} aria-hidden className="-mt-0.5 shrink-0" />}
    </SmartLink>
  );
}
