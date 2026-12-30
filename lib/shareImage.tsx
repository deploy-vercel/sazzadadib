// lib/shareImage.tsx
// Server-only building blocks for the images shown when a page is shared. They use the same
// split, colours and type as the site, drawn with next/og at build time.

import fs from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import type { CoverFocus } from './data/projectMedia';

export const shareSize = { width: 1200, height: 630 };
/** The split line, at the same 56% as on the pages */
export const shareSplit = 672;

export const shareColors = {
  paper: '#ecebe7',
  well: '#dfddd6',
  ink: '#1c1d20',
  soft: '#5a5954',
  now: '#f5b62b',
};

const fontFile = (name: string) => path.join(process.cwd(), 'assets', 'fonts', name);

// Share images are only drawn during the build. Without the comment, everything in public/
// would be packed into the server functions as well.
const publicFile = (src: string) => path.join(/* turbopackIgnore: true */ process.cwd(), 'public', src);

export async function shareFonts() {
  const [regular, semibold] = await Promise.all([
    fs.readFile(fontFile('AnekLatin-Regular.ttf')),
    fs.readFile(fontFile('AnekLatin-SemiBold.ttf')),
  ]);
  return [
    { name: 'Anek Latin', data: regular, weight: 400 as const },
    { name: 'Anek Latin', data: semibold, weight: 600 as const },
  ];
}

/** Reads an image from public/ and crops it like `object-fit: cover` around a point in percent. */
export async function sharePicture(src: string, width: number, height: number, focus?: CoverFocus) {
  // Every page reads the size and type of its share image from here, also when it is rebuilt
  // on the server, so the library is only loaded when an image is really drawn
  const { default: sharp } = await import('sharp');
  const image = sharp(publicFile(src));
  const { width: w = width, height: h = height } = await image.metadata();
  const scale = Math.max(width / w, height / h);
  const full = { width: Math.ceil(w * scale), height: Math.ceil(h * scale) };
  const buffer = await image
    .resize(full.width, full.height)
    .extract({
      left: Math.round(((full.width - width) * (focus?.x ?? 50)) / 100),
      top: Math.round(((full.height - height) * (focus?.y ?? 0)) / 100),
      width,
      height,
    })
    .png()
    .toBuffer();
  return `data:image/png;base64,${buffer.toString('base64')}`;
}

/** The logo from components/layout/Mark.tsx */
export function ShareMark({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size}>
      <path d="M0 0h32v32H0z" fill={shareColors.ink} />
      <path d="M18 0h14v32H18zM5 9h13v5H5zM11 18h7v5h-7z" fill={shareColors.now} />
    </svg>
  );
}
