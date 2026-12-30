// components/ui/LinkedText.tsx

import React from 'react';
import { TextLink } from './TextLink';

interface LinkedTextProps {
  text: string;
  /** Names to turn into links, e.g. { DUGO: '/publications#dugo-2026' } */
  links: Record<string, string>;
}

/** Links the first mention of each name, so plain strings in lib/data can stay plain. */
export function LinkedText({ text, links }: LinkedTextProps) {
  const name = Object.keys(links).find((key) => text.includes(key));
  if (!name) return <>{text}</>;

  const start = text.indexOf(name);
  return (
    <>
      {text.slice(0, start)}
      <TextLink href={links[name]} className="font-[560]">
        {name}
      </TextLink>
      {text.slice(start + name.length)}
    </>
  );
}
