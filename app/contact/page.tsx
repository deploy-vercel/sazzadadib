// app/contact/page.tsx

import React from 'react';
import { ContactForm } from '@/components/contact/ContactForm';
import { TimeCompare } from '@/components/contact/TimeCompare';
import { CopyButton } from '@/components/ui/CopyButton';
import { TextLink } from '@/components/ui/TextLink';
import { profileLinks, siteConfig } from '@/lib/config/site';
import { profileData } from '@/lib/data/profile';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Contact',
  description:
    'Write to Sazzad Hossain Adib about AI engineering roles, research collaborations, PhD positions or research internships.',
  path: '/contact',
});

export default function ContactPage() {
  const [mailbox, domain] = siteConfig.email.split('@');

  return (
    <section
      id="contact"
      data-chapter="Contact"
      className="md:grid md:min-h-svh md:grid-cols-[var(--split)_minmax(0,1fr)]"
    >
      <div className="px-(--gutter) pt-[calc(var(--header)+clamp(2rem,5.5vw,5rem))] pb-20 md:pr-8 lg:pr-[clamp(3rem,7vw,8rem)] lg:pb-28">
        <h1 className="type-title rise-in">Let’s talk</h1>
        <p className="type-lead fade-in mt-4 max-w-[27em] text-soft [--delay:200ms]">
          A research idea, a role, a collaboration: whatever it is, I would like to hear about it.
        </p>
        <div className="mt-12 lg:mt-16">
          <ContactForm />
        </div>
      </div>

      <aside
        aria-label="Contact details"
        className="field flex flex-col justify-between gap-14 px-(--gutter) pt-12 pb-16 md:pt-[calc(var(--header)+clamp(2rem,5.5vw,5rem))] md:pl-6 lg:pb-12"
      >
        <div>
          <p className="type-note text-soft">Or write directly</p>
          <p className="mt-2 text-[clamp(1.4rem,2.35vw,2.6rem)] leading-[1.08] font-[560] tracking-[-0.025em]">
            <a href={`mailto:${siteConfig.email}`} className="marker">
              {mailbox}
              <wbr />@{domain}
            </a>
          </p>
          <p className="mt-3">
            <CopyButton text={siteConfig.email}>Copy the address</CopyButton>
          </p>
        </div>

        <div>
          <h2 className="type-note mb-2 text-soft">Our clocks</h2>
          <TimeCompare timeZone={siteConfig.timeZone} place="Dhaka" />
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <h2 className="type-note text-soft">Elsewhere</h2>
            <ul className="mt-1.5 grid justify-items-start">
              {[...profileLinks, { href: siteConfig.cvPath, label: 'Download CV' }].map((link) => (
                <li key={link.href}>
                  <TextLink href={link.href} arrow className="font-normal!">
                    {link.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="type-note text-soft">Based in</h2>
            <p className="mt-2.5">{profileData.location}</p>
          </div>
        </div>
      </aside>
    </section>
  );
}
