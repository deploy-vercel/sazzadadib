// lib/config/site.ts
// Single source of truth for site-wide metadata, navigation, and external links.

export const siteConfig = {
  name: 'MD. Sazzad Hossain Adib',
  /** Name as set in headlines and running text */
  displayName: 'Sazzad Hossain Adib',
  shortName: 'Sazzad Adib',
  role: 'AI Engineer & Researcher',
  /** Follows the name in the headline of the home page and on the share image, line by line */
  headline: ['builds AI that', 'understands things', 'as they happen.'],
  description:
    'Sazzad Hossain Adib is an AI researcher and engineer in Dhaka working on real-time conversational AI, online video understanding, efficient language models and Bangla speech recognition.',
  // The fallback is the live address, so canonical links, the sitemap and share
  // images stay correct even when the variable is not set on the host.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sazzadadib.vercel.app',
  email: 'sazzad.adib@northsouth.edu',
  location: 'Dhaka, Bangladesh',
  timeZone: 'Asia/Dhaka',
  cvPath: '/sazzad.pdf',
  openTo: ['AI engineering roles', 'Research collaborations', 'PhD opportunities', 'Research internships'],
  links: {
    github: 'https://github.com/sazzadadib',
    linkedin: 'https://linkedin.com/in/sazzadadib',
    scholar: 'https://scholar.google.com/citations?user=wRk3C-wAAAAJ&hl=en',
  },
  keywords: [
    'Sazzad Hossain Adib',
    'AI researcher',
    'AI engineer',
    'Online temporal action localization',
    'LLM pruning',
    'Efficient LLM deployment',
    'Real-time conversational AI',
    'Bangla speech recognition',
    'Retrieval-augmented generation',
    'PyTorch',
    'Next.js',
  ],
} as const;

export interface NavLink {
  href: string;
  label: string;
}

/** The wordmark links home, so the bar itself only lists the inner pages. */
export const navLinks: NavLink[] = [
  { href: '/about', label: 'About' },
  { href: '/experience', label: 'Experience' },
  { href: '/publications', label: 'Research' },
  { href: '/projects', label: 'Projects' },
  { href: '/skills', label: 'Skills' },
  { href: '/contact', label: 'Contact' },
];

export const profileLinks: NavLink[] = [
  { href: siteConfig.links.github, label: 'GitHub' },
  { href: siteConfig.links.linkedin, label: 'LinkedIn' },
  { href: siteConfig.links.scholar, label: 'Google Scholar' },
];
