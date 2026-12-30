// app/layout.tsx

import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Anek_Bangla, Anek_Latin, Source_Serif_4 } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { PageTransition } from '@/components/layout/PageTransition';
import { Footer } from '@/components/layout/Footer';
import { Assistant } from '@/components/chat/Assistant';
import { siteConfig } from '@/lib/config/site';
import { personJsonLd, JsonLd } from '@/lib/structuredData';
import { themeScript } from '@/lib/theme';

// Anek is one family drawn for both Latin and Bangla, the script half of the research is about.
const anekLatin = Anek_Latin({
  subsets: ['latin'],
  variable: '--font-anek',
  display: 'swap',
});

// Only fetched on pages that contain Bangla text
const anekBangla = Anek_Bangla({
  subsets: ['bengali'],
  weight: ['400', '600'],
  variable: '--font-anek-bangla',
  display: 'swap',
  preload: false,
});

// For longer reading on the About and Research pages, so it is not preloaded everywhere
const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-source-serif',
  display: 'swap',
  preload: false,
});

const title = `${siteConfig.displayName} | ${siteConfig.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: siteConfig.shortName,
    locale: 'en_US',
    url: '/',
    title,
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ecebe7' },
    { media: '(prefers-color-scheme: dark)', color: '#1c1d20' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${anekLatin.variable} ${anekBangla.variable} ${sourceSerif.variable}`}
      // The theme script below sets data-theme and a class before React takes over
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <JsonLd data={personJsonLd} />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="min-h-screen">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <Assistant />
      </body>
    </html>
  );
}
