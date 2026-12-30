// components/ui/CopyButton.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CopyButtonProps {
  text: string;
  children: React.ReactNode;
  className?: string;
}

export function CopyButton({ text, children, className }: CopyButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const timer = setTimeout(() => setStatus('idle'), 2400);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  const Icon = status === 'copied' ? Check : Copy;
  return (
    <button
      type="button"
      onClick={copy}
      className={cn('link marker inline-flex items-center gap-1.5 py-1 font-[520]', className)}
    >
      {children}
      <Icon size="1em" strokeWidth={2} aria-hidden className="-mt-0.5 shrink-0" />
      <span role="status" className={cn('no-underline', status === 'idle' && 'sr-only')}>
        {status === 'copied' && 'Copied'}
        {status === 'failed' && 'Copying is blocked here'}
      </span>
    </button>
  );
}
