// lib/projectImages.ts
// Server-only: reads each project's public/projects/<id> folder directly, so any image
// dropped in there (any filename, any common raster format) shows up automatically.
// Covers, crops and captions come from lib/data/projectMedia.ts when they are set.

import fs from 'node:fs';
import path from 'node:path';
import { projectMedia, type CoverFocus } from './data/projectMedia';
import { getProject } from './data/projects';

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface ProjectCover {
  src: string;
  alt: string;
  focus: CoverFocus;
}

const folder = (projectId: string) => path.join(process.cwd(), 'public', 'projects', projectId);

/** File names of every supported image of a project, in natural order. */
function listFiles(projectId: string): string[] {
  let entries: string[];
  try {
    entries = fs.readdirSync(folder(projectId));
  } catch {
    return [];
  }
  return entries
    .filter((name) => IMAGE_EXTENSIONS.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
}

function describe(projectId: string, file: string) {
  const caption = projectMedia[projectId]?.captions?.[file];
  const title = getProject(projectId)?.title ?? projectId;
  return { caption, alt: caption ? `${title}: ${caption}` : `Screenshot of ${title}` };
}

/** Every image of a project with its real dimensions, so pages can reserve the right space. */
export async function getProjectImages(projectId: string): Promise<ProjectImage[]> {
  // Loaded only here, during the build. The home page needs covers but not this library, and
  // it is rebuilt on the server every day, where the library may not be available.
  const { default: sharp } = await import('sharp');
  return Promise.all(
    listFiles(projectId).map(async (file) => {
      const { width = 1600, height = 900 } = await sharp(path.join(folder(projectId), file)).metadata();
      return { src: `/projects/${projectId}/${file}`, width, height, ...describe(projectId, file) };
    })
  );
}

/** The image that represents a project on listing pages. */
export function getProjectCover(projectId: string): ProjectCover | undefined {
  const files = listFiles(projectId);
  const media = projectMedia[projectId];
  const file = media?.cover && files.includes(media.cover) ? media.cover : files[0];
  if (!file) return undefined;
  return {
    src: `/projects/${projectId}/${file}`,
    alt: describe(projectId, file).alt,
    focus: media?.coverFocus ?? { x: 50, y: 0, zoom: 1 },
  };
}
