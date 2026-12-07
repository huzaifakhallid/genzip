import React from 'react';
import { ApplicationStatus } from '../../types/genzip';
import { cx } from './cx';

export type BadgeTone = 'accent' | 'ink' | 'brand' | 'neutral' | 'soft' | 'white' | 'muted';
export type BadgeSize = 'xs' | 'sm' | 'md' | 'lg';

const tones: Record<BadgeTone, string> = {
  accent: 'bg-accent text-ink',
  ink: 'bg-ink text-accent',
  brand: 'bg-canvas text-primary',
  neutral: 'bg-canvas text-ink',
  soft: 'bg-primary-soft/40 text-ink',
  white: 'bg-white text-primary',
  muted: 'bg-canvas text-ink/60',
};

const sizes: Record<BadgeSize, string> = {
  xs: 'gap-1 px-2 py-0.5 text-[10px]',
  sm: 'gap-1 px-2.5 py-0.5 text-[11px]',
  md: 'gap-1 px-2.5 py-0.5 text-xs',
  lg: 'gap-1.5 px-3 py-1 text-xs',
};

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  size?: BadgeSize;
  icon?: React.ReactNode;
}

export function Badge({ tone = 'accent', size = 'sm', icon, className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cx('inline-flex items-center rounded-full font-bold', tones[tone], sizes[size], className)}
      {...rest}
    >
      {icon}
      {children}
    </span>
  );
}

/** Colour scheme for an application status (badge or status pill). */
export function statusTone(status: ApplicationStatus): BadgeTone {
  switch (status) {
    case 'Completed':
    case 'Accepted':
      return 'ink';
    case 'Shortlisted':
      return 'accent';
    case 'Rejected':
      return 'muted';
    default:
      return 'soft';
  }
}

export function statusClass(status: ApplicationStatus) {
  return tones[statusTone(status)];
}
