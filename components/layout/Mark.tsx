// components/layout/Mark.tsx

import React from 'react';

/**
 * The logo is the hero in miniature: two spans that are still running, flowing into the
 * field that stands for the present. The favicon in app/icon.svg uses the same drawing.
 */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden focusable="false">
      <path d="M0 0h32v32H0z" fill="#1c1d20" />
      <path d="M18 0h14v32H18zM5 9h13v5H5zM11 18h7v5h-7z" fill="#f5b62b" />
    </svg>
  );
}
