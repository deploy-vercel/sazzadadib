// components/ui/useNow.ts
'use client';

import { useEffect, useState } from 'react';

/** The current time, updated every few seconds; null until the page is running in a browser. */
export function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = setInterval(tick, 15_000);
    return () => clearInterval(timer);
  }, []);

  return now;
}

/** Hours between a time zone and the visitor's own, rounded to the quarter hour. */
export function offsetFrom(timeZone: string, at: Date): number {
  const there = new Date(at.toLocaleString('en-US', { timeZone }));
  const here = new Date(at.toLocaleString('en-US'));
  return Math.round((there.getTime() - here.getTime()) / 900_000) / 4;
}

export function describeOffset(hours: number): string {
  if (hours === 0) return 'the same as yours';
  const whole = Math.floor(Math.abs(hours));
  const minutes = (Math.abs(hours) - whole) * 60;
  const amount = [whole && `${whole} ${whole === 1 ? 'hour' : 'hours'}`, minutes && `${minutes} minutes`];
  return `${amount.filter(Boolean).join(' ')} ${hours > 0 ? 'ahead of' : 'behind'} you`;
}
