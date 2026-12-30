// components/ui/SmartLink.tsx

import React from 'react';
import Link from 'next/link';

type SmartLinkProps = Omit<React.ComponentPropsWithoutRef<'a'>, 'href'> & { href: string };

const opensNewTab = (href: string) => href.startsWith('http') || href.endsWith('.pdf');

/**
 * One link component for the whole site: client-side navigation for internal routes,
 * a new tab for other sites and PDFs (announced to screen readers), plain for mailto.
 */
export function SmartLink({ href, children, ...rest }: SmartLinkProps) {
  if (opensNewTab(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (href.startsWith('mailto:') || href.startsWith('#')) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
