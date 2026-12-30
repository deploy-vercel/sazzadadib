// components/ui/LocalTime.tsx
'use client';

import React from 'react';
import { describeOffset, offsetFrom, useNow } from './useNow';

interface LocalTimeProps {
  timeZone: string;
  place: string;
}

/** The current time where he is, so visitors know when to expect a reply. */
export function LocalTime({ timeZone, place }: LocalTimeProps) {
  const now = useNow();
  if (!now) return <>In {place}</>;

  const time = now.toLocaleTimeString('en-US', { timeZone, hour: 'numeric', minute: '2-digit' });
  return (
    <>
      It is <time dateTime={now.toISOString()}>{time}</time> in {place}, {describeOffset(offsetFrom(timeZone, now))}
    </>
  );
}
