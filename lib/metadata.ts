// lib/metadata.ts

import type { Metadata } from 'next';
import { siteConfig } from './config/site';

interface PageMetadata {
  title: string;
  description: string;
  path: string;
  /** Set when the route has its own opengraph-image file, which then takes the place of the default */
  ownImage?: boolean;
}

/**
 * Metadata for an inner page. Open Graph objects replace the parent's instead of merging
 * with it, so each page needs the complete set, including the share image.
 */
export function pageMetadata({ title, description, path, ownImage = false }: PageMetadata): Metadata {
  const share = ownImage ? {} : { images: [{ url: '/opengraph-image', width: 1200, height: 630 }] };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: siteConfig.shortName,
      locale: 'en_US',
      url: path,
      title: `${title} | ${siteConfig.shortName}`,
      description,
      ...share,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${siteConfig.shortName}`,
      description,
      ...share,
    },
  };
}
