// components/ui/FactList.tsx

import React from 'react';
import { cn } from '@/lib/utils';

interface Fact {
  label: string;
  value: React.ReactNode;
}

/** Label and value pairs separated by hairlines */
export function FactList({ facts, className }: { facts: Fact[]; className?: string }) {
  return (
    <dl className={cn('ruled self-start', className)}>
      {facts.map((fact) => (
        <div key={fact.label} className="grid gap-x-6 gap-y-0.5 py-3 sm:grid-cols-[9rem_minmax(0,1fr)]">
          <dt className="text-soft">{fact.label}</dt>
          <dd>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
