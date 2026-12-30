// components/chat/RichText.tsx

import React from 'react';
import { SmartLink } from '@/components/ui/SmartLink';
import { cn } from '@/lib/utils';

const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;
const LIST_ITEM = /^\s*(?:[-*•]|(\d+)[.)])\s+(.*)$/;

/** Only addresses a visitor can safely open; anything else stays plain text */
const isSafe = (href: string) => /^(\/(?!\/)|https:\/\/|mailto:)/.test(href);

function inline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    const [whole, bold, label, href, code, email] = match;
    const key = match.index;
    if (key > last) parts.push(text.slice(last, key));
    if (bold) parts.push(<strong key={key} className="font-[580]">{inline(bold)}</strong>);
    else if (code) parts.push(code);
    else {
      const target = email ? `mailto:${email}` : href;
      parts.push(
        isSafe(target) ? (
          <SmartLink key={key} href={target} className="link marker">
            {label ?? email}
          </SmartLink>
        ) : (
          label
        )
      );
    }
    last = key + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/** Hides Markdown that has started to arrive but is not complete yet */
function settle(text: string): string {
  const whole = text.replace(/\[([^\]]*)(?:\]\([^)]*|\])?$/, '$1').replace(/\*+$/, '');
  return (whole.match(/\*\*/g)?.length ?? 0) % 2 ? `${whole}**` : whole;
}

interface RichTextProps {
  text: string;
  /** Shows a cursor at the end while more text is on its way */
  streaming?: boolean;
}

/** The small part of Markdown the assistant uses: paragraphs, lists, bold and links. */
export function RichText({ text, streaming = false }: RichTextProps) {
  const blocks: React.ReactNode[] = [];
  let items: string[] = [];
  let ordered = false;

  const closeList = () => {
    if (items.length === 0) return;
    const List = ordered ? 'ol' : 'ul';
    blocks.push(
      <List key={blocks.length} className={cn('grid gap-1.5 pl-5', ordered ? 'list-decimal' : 'list-[square]')}>
        {items.map((item, index) => (
          <li key={index} className="pl-1 marker:text-soft">
            {inline(item)}
          </li>
        ))}
      </List>
    );
    items = [];
  };

  for (const line of (streaming ? settle(text) : text).split('\n')) {
    const item = line.match(LIST_ITEM);
    if (item) {
      if (items.length > 0 && ordered !== Boolean(item[1])) closeList();
      ordered = Boolean(item[1]);
      items.push(item[2]);
    } else if (line.trim()) {
      closeList();
      blocks.push(<p key={blocks.length}>{inline(line.replace(/^#+\s*/, ''))}</p>);
    } else if (items.length > 0 && !ordered) {
      closeList();
    }
  }
  closeList();

  return (
    <div className={cn('grid gap-2.5 break-words', streaming && 'streaming')}>
      {blocks.length > 0 || !streaming ? blocks : <p />}
    </div>
  );
}
