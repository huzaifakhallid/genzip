import React from 'react';
import { motion } from 'motion/react';
import type { LucideIcon } from 'lucide-react';
import { fadeUp, staggerChildren } from '../../lib/motion';
import { cx } from './cx';
import { Urdu } from './Layout';

/** Thin concentric arcs in the band's corner: texture without a gradient. */
function BandPattern() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 400"
      className="pointer-events-none absolute -right-24 -top-28 h-[420px] w-[420px] text-glacier opacity-[0.14]"
    >
      {[60, 100, 140, 180, 220].map((r) => (
        <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="currentColor" strokeWidth="1" />
      ))}
    </svg>
  );
}

interface PageHeroProps {
  /** Small lemon label above the title, e.g. "Module 02". */
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  urdu?: string;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  /** Right side of the band: a key number, chart or ring. */
  aside?: React.ReactNode;
  /** Bottom of the band: usually a row of HeroStats. */
  children?: React.ReactNode;
  /** Cards that overlap the bottom edge of the band. */
  overlap?: React.ReactNode;
}

/** Navy header band that opens every page. */
export function PageHero({ eyebrow, title, urdu, description, actions, aside, children, overlap }: PageHeroProps) {
  return (
    <motion.div variants={fadeUp}>
      <div
        className={cx(
          'relative overflow-hidden rounded-2xl bg-ink px-5 pt-6 text-white sm:px-8 sm:pt-8',
          overlap ? 'pb-20 sm:pb-24' : 'pb-6 sm:pb-8'
        )}
      >
        <BandPattern />
        <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="min-w-0 max-w-2xl">
            {eyebrow && <div className="mb-3 text-[12px] font-medium tracking-wide text-accent">{eyebrow}</div>}
            <div className="flex flex-wrap items-baseline gap-x-3">
              <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.025em] sm:text-[34px]">{title}</h1>
              {urdu && <Urdu className="text-xl text-glacier">{urdu}</Urdu>}
            </div>
            {description && (
              <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-on-navy sm:line-clamp-none sm:text-[15px]">{description}</p>
            )}
            {actions && <div className="mt-5 flex flex-wrap gap-2">{actions}</div>}
          </div>
          {aside && <div className="min-w-0">{aside}</div>}
        </div>
        {children && <div className="relative mt-7">{children}</div>}
      </div>
      {overlap && (
        <motion.div
          variants={staggerChildren(0.06, 0.15)}
          initial="hidden"
          animate="show"
          className="relative -mt-14 px-3 sm:-mt-16 sm:px-6"
        >
          {overlap}
        </motion.div>
      )}
    </motion.div>
  );
}

/** Row of numbers inside the band, separated by hairlines. */
export function HeroStats({ children }: { children: React.ReactNode }) {
  return (
    <dl className="grid grid-cols-2 gap-y-4 border-t border-white/10 pt-5 sm:flex sm:gap-0 sm:divide-x sm:divide-white/10">
      {children}
    </dl>
  );
}

export function HeroStat({ label, value, sub }: { label: React.ReactNode; value: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <div className="min-w-0 sm:flex-1 sm:px-6 sm:first:pl-0">
      <dt className="text-[12px] text-on-navy">{label}</dt>
      <dd className="tabular mt-1 text-xl font-semibold tracking-[-0.02em]">{value}</dd>
      {sub && <dd className="mt-0.5 text-[12px] text-on-navy/80">{sub}</dd>}
    </div>
  );
}

const tileTone = {
  glacier: 'bg-glacier-soft text-ink',
  lemon: 'bg-accent-soft text-ink',
  navy: 'bg-ink text-accent',
  positive: 'bg-positive-soft text-positive',
} as const;

export type TileTone = keyof typeof tileTone;

/** Icon on a tinted rounded square. */
export function IconTile({ icon: Icon, tone = 'glacier', size = 'md' }: { icon: LucideIcon; tone?: TileTone; size?: 'sm' | 'md' }) {
  return (
    <span
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-xl',
        size === 'md' ? 'h-10 w-10' : 'h-8 w-8 rounded-lg',
        tileTone[tone]
      )}
    >
      <Icon className={size === 'md' ? 'h-5 w-5' : 'h-4 w-4'} strokeWidth={1.75} />
    </span>
  );
}

interface MetricCardProps {
  icon: LucideIcon;
  tone?: TileTone;
  label: React.ReactNode;
  value: React.ReactNode;
  sub?: React.ReactNode;
  /** Small element at the top right, e.g. a ring or a trend. */
  corner?: React.ReactNode;
  onClick?: () => void;
}

/** White card with an icon tile, used in rows that overlap the hero band. */
export function MetricCard({ icon, tone = 'glacier', label, value, sub, corner, onClick }: MetricCardProps) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-2">
        <IconTile icon={icon} tone={tone} />
        {corner}
      </div>
      <div className="mt-4 text-[13px] text-muted">{label}</div>
      <div className="tabular mt-0.5 text-[26px] font-semibold leading-tight tracking-[-0.025em]">{value}</div>
      {sub && <div className="mt-0.5 truncate text-[12px] text-faint">{sub}</div>}
    </>
  );
  const cls =
    'block h-full w-full rounded-2xl border border-line bg-surface p-4 text-left shadow-card sm:p-5';
  return (
    <motion.div variants={fadeUp} className="min-w-0">
      {onClick ? (
        <motion.button
          type="button"
          onClick={onClick}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className={cx(cls, 'transition-shadow duration-200 hover:shadow-float')}
        >
          {body}
        </motion.button>
      ) : (
        <div className={cls}>{body}</div>
      )}
    </motion.div>
  );
}

/** Grid for MetricCards. */
export function MetricGrid({ children, columns = 4 }: { children: React.ReactNode; columns?: 2 | 3 | 4 }) {
  return (
    <div
      className={cx(
        'grid grid-cols-2 gap-3 sm:gap-4',
        columns === 3 && 'lg:grid-cols-3',
        columns === 4 && 'lg:grid-cols-4'
      )}
    >
      {children}
    </div>
  );
}
