import React, { useEffect } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'motion/react';
import { ease, spring } from '../../lib/motion';
import { cx } from './cx';

interface AnimatedNumberProps {
  value: number;
  format?: (n: number) => string;
  className?: string;
}

/**
 * Shows a number that counts to its new value when it changes
 * (it does not count up on first render, so pages appear settled).
 */
export function AnimatedNumber({ value, format = (n) => Math.round(n).toLocaleString('en-US'), className }: AnimatedNumberProps) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => format(v));
  useEffect(() => {
    const controls = animate(mv, value, { duration: 0.7, ease: ease.out });
    return () => controls.stop();
  }, [mv, value]);
  return <motion.span className={cx('tabular', className)}>{text}</motion.span>;
}

const barTone = {
  ink: 'bg-ink',
  accent: 'bg-accent',
  positive: 'bg-positive',
};

interface ProgressBarProps {
  /** 0–100 */
  value: number;
  tone?: keyof typeof barTone;
  className?: string;
  label?: string;
}

/** Thin bar that grows into place and springs to new values. */
export function ProgressBar({ value, tone = 'ink', className, label }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cx('h-1.5 w-full overflow-hidden rounded-full bg-subtle', className)}
    >
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: pct / 100 }}
        transition={spring.gentle}
        className={cx('h-full w-full origin-left rounded-full', barTone[tone])}
      />
    </div>
  );
}

interface SplitBarProps {
  segments: { label: string; value: number; className: string }[];
}

/** One bar divided into proportional segments (e.g. Spend / Save / Transport). */
export function SplitBar({ segments }: SplitBarProps) {
  const total = segments.reduce((a, s) => a + s.value, 0) || 1;
  return (
    <div className="flex h-3 w-full gap-1 overflow-hidden rounded-full" aria-hidden>
      {segments.map((s) => (
        <motion.div
          key={s.label}
          layout
          transition={spring.smooth}
          style={{ flexGrow: s.value / total, flexBasis: 0 }}
          className={cx('h-full min-w-1 rounded-full', s.className)}
        />
      ))}
    </div>
  );
}

/** Table that scrolls sideways on small screens. */
export function Table({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cx('overflow-x-auto', className)}>
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">{children}</table>
    </div>
  );
}

export function Th({ children, className }: { children?: React.ReactNode; className?: string }) {
  return (
    <th className={cx('border-b border-line px-4 py-2.5 text-[12px] font-medium text-muted first:pl-5 last:pr-5', className)}>
      {children}
    </th>
  );
}

export function Td({ children, className }: { children?: React.ReactNode; className?: string }) {
  return <td className={cx('px-4 py-3 align-middle first:pl-5 last:pr-5', className)}>{children}</td>;
}
