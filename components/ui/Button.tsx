// components/ui/Button.tsx

import React from 'react';
import { cn } from '@/lib/utils';
import { SmartLink } from './SmartLink';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'solid' | 'outline';
  className?: string;
  href?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit';
}

// The fill is a marker: it runs across the button from left to right on hover.
const base =
  'marker inline-flex min-h-12 items-center justify-center gap-2.5 px-5 pt-0.5 text-[1.0625rem] font-[560] tracking-[-0.005em]';

const variants = {
  solid: 'bg-ink text-paper',
  outline: 'border border-edge text-ink hover:border-transparent',
};

export function Button({
  children,
  variant = 'solid',
  className,
  href,
  icon,
  onClick,
  disabled = false,
  type = 'button',
}: ButtonProps) {
  const classes = cn(base, variants[variant], disabled && 'pointer-events-none opacity-60', className);
  const content = (
    <>
      {children}
      {icon}
    </>
  );

  if (href) {
    return (
      <SmartLink href={href} className={classes}>
        {content}
      </SmartLink>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}
