// components/layout/Footer.tsx

import React from 'react';
import { navLinks, profileLinks, siteConfig } from '@/lib/config/site';
import { LocalTime } from '@/components/ui/LocalTime';
import { SmartLink } from '@/components/ui/SmartLink';
import { TextLink } from '@/components/ui/TextLink';

export function Footer() {
  const [mailbox, domain] = siteConfig.email.split('@');

  return (
    <footer className="deep">
      <div className="wrap split-grid pt-16 pb-24 lg:pt-20 lg:pb-12">
        <p className="type-section">
          <a href={`mailto:${siteConfig.email}`} className="marker">
            {mailbox}
            <wbr />@{domain}
          </a>
        </p>

        <div className="grid grid-cols-2 gap-6">
          <nav aria-label="Footer">
            <ul className="grid justify-items-start gap-1.5">
              {[{ href: '/', label: 'Home' }, ...navLinks].map((link) => (
                <li key={link.href}>
                  <SmartLink href={link.href} className="marker inline-block py-0.5">
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="grid content-start justify-items-start gap-1.5">
            {[...profileLinks, { href: siteConfig.cvPath, label: 'Download CV' }].map((link) => (
              <li key={link.href}>
                <TextLink href={link.href} arrow className="py-0.5! font-normal!">
                  {link.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>

        <p className="type-note text-soft lg:mt-16">
          <LocalTime timeZone={siteConfig.timeZone} place="Dhaka" />
        </p>
        <p className="type-note -mt-8 text-soft lg:mt-16">
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}
