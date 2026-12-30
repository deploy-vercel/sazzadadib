// components/projects/ProjectCover.tsx

import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { getProjectCover } from '@/lib/projectImages';
import { getProject } from '@/lib/data/projects';
import { AccuracyCover, DialectCover } from './TypeCovers';

/** Projects whose work is not an interface get a cover set in type instead of a screenshot */
const TYPE_COVERS: Record<string, () => React.JSX.Element> = {
  shobdotori: DialectCover,
  'road-accident-analysis': AccuracyCover,
};

export const hasTypeCover = (projectId: string) => projectId in TYPE_COVERS;

interface ProjectCoverProps {
  projectId: string;
  /** Passed to next/image, so only the size that is needed gets downloaded */
  sizes: string;
  className?: string;
  imageClassName?: string;
  /** For the main image of a page */
  preload?: boolean;
  /** For a cover that is on the first screen of larger displays */
  eager?: boolean;
}

/** Fills its parent, which sets the size and needs `position: relative`. */
export function ProjectCover({
  projectId,
  sizes,
  className,
  imageClassName,
  preload,
  eager,
}: ProjectCoverProps) {
  const TypeCover = TYPE_COVERS[projectId];
  if (TypeCover) {
    return (
      <div className={cn('absolute inset-0', className)}>
        <TypeCover />
      </div>
    );
  }

  const cover = getProjectCover(projectId);
  const point = cover && `${cover.focus.x}% ${cover.focus.y}%`;
  return (
    <div className={cn('absolute inset-0 overflow-hidden bg-well', className)}>
      {cover ? (
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes={sizes}
          preload={preload}
          loading={eager ? 'eager' : undefined}
          className={cn('object-cover', imageClassName)}
          style={
            {
              objectPosition: point,
              transformOrigin: point,
              '--zoom': cover.focus.zoom,
              // Narrow frames crop closely enough already; they set --zoom-amount to 0
              scale: 'calc(1 + (var(--zoom) - 1) * var(--zoom-amount, 1))',
            } as React.CSSProperties
          }
        />
      ) : (
        <span className="type-item absolute bottom-4 left-5">{getProject(projectId)?.title}</span>
      )}
    </div>
  );
}
