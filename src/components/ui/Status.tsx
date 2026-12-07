import React from 'react';
import { ApplicationStatus } from '../../types/genzip';
import { cx } from './cx';

export type Tone = 'positive' | 'warning' | 'neutral' | 'negative' | 'info';

const dotTone: Record<Tone, string> = {
  positive: 'bg-positive',
  warning: 'bg-accent',
  neutral: 'bg-faint',
  negative: 'bg-negative',
  info: 'bg-ink',
};

/** A status shown as a coloured dot and a word, instead of a pill. */
export function Status({ tone, children, className }: { tone: Tone; children: React.ReactNode; className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-1.5 text-[13px] text-ink', className)}>
      <span aria-hidden className={cx('h-1.5 w-1.5 shrink-0 rounded-full', dotTone[tone])} />
      {children}
    </span>
  );
}

export type TagTone = 'neutral' | 'accent' | 'positive' | 'outline';

const tagTone: Record<TagTone, string> = {
  neutral: 'bg-subtle text-ink',
  accent: 'bg-accent-soft text-ink',
  positive: 'bg-positive-soft text-positive',
  outline: 'border border-line text-muted',
};

/** Small quiet label for categories and metadata. */
export function Tag({
  tone = 'neutral',
  icon,
  children,
  className,
}: {
  tone?: TagTone;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cx(
        'inline-flex h-6 items-center gap-1 rounded-md px-2 text-xs font-medium whitespace-nowrap',
        tagTone[tone],
        className
      )}
    >
      {icon}
      {children}
    </span>
  );
}

export function applicationTone(status: ApplicationStatus): Tone {
  switch (status) {
    case 'Completed':
    case 'Accepted':
      return 'positive';
    case 'Shortlisted':
      return 'warning';
    case 'Under Review':
      return 'info';
    case 'Rejected':
      return 'negative';
    default:
      return 'neutral';
  }
}
