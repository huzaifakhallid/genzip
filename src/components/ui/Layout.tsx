import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { duration, ease, fadeUp, spring, staggerChildren } from '../../lib/motion';
import { cx } from './cx';

/** Urdu text, set in Nastaliq and right-to-left. */
export function Urdu({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span lang="ur" dir="rtl" className={cx('font-urdu font-medium leading-[1.9]', className)}>
      {children}
    </span>
  );
}

interface PageHeaderProps {
  title: React.ReactNode;
  urdu?: string;
  description?: React.ReactNode;
  actions?: React.ReactNode;
}

/** Page title block. */
export function PageHeader({ title, urdu, description, actions }: PageHeaderProps) {
  return (
    <motion.header variants={fadeUp} className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <div className="min-w-0 max-w-2xl">
        <div className="flex items-baseline gap-3">
          <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.025em] sm:text-[32px]">{title}</h1>
          {urdu && <Urdu className="text-xl text-faint">{urdu}</Urdu>}
        </div>
        {description && <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </motion.header>
  );
}

/**
 * Wraps a page so its direct sections reveal one after another.
 * Give each section `variants={fadeUp}` (Section and PageHeader already do).
 */
export function Page({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={staggerChildren(0.05)}
      className={cx('space-y-8 sm:space-y-10', className)}
    >
      {children}
    </motion.div>
  );
}

interface SectionProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/** A titled block of a page. */
export function Section({ title, description, action, children, className }: SectionProps) {
  return (
    <motion.section variants={fadeUp} className={className}>
      {(title || action) && (
        <div className="mb-3 flex items-end justify-between gap-4">
          <div className="min-w-0">
            {title && <h2 className="text-base font-semibold tracking-[-0.01em]">{title}</h2>}
            {description && <p className="mt-0.5 text-[13px] text-muted">{description}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </motion.section>
  );
}

/** Bordered surface. */
export function Panel({
  children,
  className,
  padded = false,
}: {
  children: React.ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <div className={cx('rounded-2xl border border-line bg-surface shadow-raise', padded && 'p-4 sm:p-5', className)}>
      {children}
    </div>
  );
}

/** List with hairline dividers, inside a Panel. */
export function List({ children, className }: { children: React.ReactNode; className?: string }) {
  return <ul className={cx('divide-y divide-line', className)}>{children}</ul>;
}

interface StatProps {
  label: React.ReactNode;
  value: React.ReactNode;
  sub?: React.ReactNode;
  className?: string;
}

export function Stat({ label, value, sub, className }: StatProps) {
  return (
    <div className={cx('bg-surface p-4 sm:p-5', className)}>
      <div className="text-[13px] text-muted">{label}</div>
      <div className="tabular mt-1 text-2xl font-semibold tracking-[-0.02em]">{value}</div>
      {sub && <div className="mt-0.5 text-[13px] text-muted">{sub}</div>}
    </div>
  );
}

/** Row of Stats separated by hairlines. */
export function StatGroup({ children, columns = 4 }: { children: React.ReactNode; columns?: 2 | 3 | 4 }) {
  return (
    <div
      className={cx(
        'grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-raise',
        columns === 3 && 'sm:grid-cols-3',
        columns === 4 && 'lg:grid-cols-4'
      )}
    >
      {children}
    </div>
  );
}

/** Label/value pairs. */
export function DefinitionList({
  items,
  className,
}: {
  items: { label: React.ReactNode; value: React.ReactNode }[];
  className?: string;
}) {
  return (
    <dl className={cx('divide-y divide-line text-sm', className)}>
      {items.map((item, i) => (
        <div key={i} className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="text-muted">{item.label}</dt>
          <dd className="tabular text-right font-medium">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function EmptyState({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-10 text-center text-sm text-muted">
      <p className="max-w-sm">{children}</p>
      {action}
    </div>
  );
}

/** Saffron square mark plus the name. */
export function Wordmark({ compact = false, inverse = false }: { compact?: boolean; inverse?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-[15px] font-bold leading-none tracking-tight text-ink">
        g
      </span>
      {!compact && (
        <span className={cx('text-[17px] font-semibold tracking-[-0.02em]', inverse && 'text-white')}>GenZip</span>
      )}
    </span>
  );
}

export function Avatar({
  initials,
  size = 'md',
  tone = 'ink',
}: {
  initials: string;
  size?: 'sm' | 'md' | 'lg';
  /** ink for the signed-in person, soft for everyone else, accent on navy. */
  tone?: 'ink' | 'soft' | 'accent';
}) {
  return (
    <span
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-full font-semibold',
        tone === 'ink' && 'bg-ink text-white',
        tone === 'soft' && 'bg-subtle text-ink',
        tone === 'accent' && 'bg-accent text-ink',
        size === 'sm' && 'h-8 w-8 text-xs',
        size === 'md' && 'h-10 w-10 text-sm',
        size === 'lg' && 'h-16 w-16 text-xl'
      )}
    >
      {initials}
    </span>
  );
}

interface RowProps {
  leading?: React.ReactNode;
  title: React.ReactNode;
  meta?: React.ReactNode;
  trailing?: React.ReactNode;
  /** Makes the whole row a button with a chevron. */
  onClick?: () => void;
  /** Animate in/out and slide when the list reorders (use inside AnimatePresence). */
  animated?: boolean;
  children?: React.ReactNode;
  className?: string;
}

/** One row of a List. */
export function Row({ leading, title, meta, trailing, onClick, animated, children, className }: RowProps) {
  const body = (
    <>
      {leading && <div className="shrink-0">{leading}</div>}
      <div className="min-w-0 flex-1">
        <div className="text-[15px] font-medium leading-snug">{title}</div>
        {meta && <div className="mt-0.5 text-[13px] leading-snug text-muted">{meta}</div>}
        {children}
      </div>
      {trailing && <div className="flex shrink-0 items-center gap-2 text-right">{trailing}</div>}
      {onClick && <ChevronRight className="h-4 w-4 shrink-0 text-faint transition-transform duration-200 group-hover:translate-x-0.5" />}
    </>
  );
  const inner = 'flex w-full items-center gap-3 px-4 py-3.5 sm:gap-4 sm:px-5';
  return (
    <motion.li
      layout={animated ? 'position' : undefined}
      initial={animated ? { opacity: 0 } : false}
      animate={{ opacity: 1, transition: { duration: duration.base, ease: ease.out } }}
      exit={{ opacity: 0, transition: { duration: duration.fast, ease: ease.in } }}
      transition={spring.smooth}
      className={className}
    >
      {onClick ? (
        <button type="button" onClick={onClick} className={cx(inner, 'group text-left transition-colors duration-150 hover:bg-paper/80')}>
          {body}
        </button>
      ) : (
        <div className={inner}>{body}</div>
      )}
    </motion.li>
  );
}
