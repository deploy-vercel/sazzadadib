// components/layout/PageTransition.tsx
'use client';

import React, { useEffect, useState, ViewTransition } from 'react';

/**
 * Cross-fades from one page to the next. The first page is left alone: if it arrives in
 * parts, React would animate those too, by putting temporary names on elements that it is
 * about to compare with the server's HTML.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const [arrived, setArrived] = useState(false);

  useEffect(() => setArrived(true), []);

  return <ViewTransition update={arrived ? 'auto' : 'none'}>{children}</ViewTransition>;
}
