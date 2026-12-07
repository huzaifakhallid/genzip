import React from 'react';
import { Info } from 'lucide-react';
import { cx } from './cx';

/** Small explanatory note with an info icon. */
export function Notice({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        'flex items-start gap-2 rounded-xl border border-primary-soft/40 bg-canvas p-3 text-xs text-ink/80',
        className
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <span>{children}</span>
    </div>
  );
}

/** Placeholder text for an empty list. */
export function EmptyState({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cx('rounded-xl bg-canvas p-4 text-xs text-ink/70', className)}>{children}</p>;
}

const barTones = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  ink: 'bg-ink',
  gradient: 'bg-gradient-to-r from-primary to-primary-soft',
};

interface ProgressBarProps {
  /** 0–100; clamped. */
  value: number;
  tone?: keyof typeof barTones;
  size?: 'sm' | 'md';
  className?: string;
}

export function ProgressBar({ value, tone = 'gradient', size = 'sm', className }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cx(
        'w-full overflow-hidden rounded-full bg-canvas',
        size === 'md' ? 'h-3' : 'h-2.5',
        className
      )}
    >
      <div className={cx('h-full rounded-full', barTones[tone])} style={{ width: `${pct}%` }} />
    </div>
  );
}
