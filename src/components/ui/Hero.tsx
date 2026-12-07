import React from 'react';
import { motion } from 'motion/react';
import type { LucideIcon } from 'lucide-react';
import { ease, fadeUp, staggerChildren } from '../../lib/motion';
import { cx } from './cx';
import { Urdu } from './Layout';

/** White swoosh across the band's lower right, as on a poster. */
function Swoosh() {
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 1000 400"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, ease: ease.out, delay: 0.1 }}
    >
      <path d="M600,0 C700,70 800,170 1000,215 L1000,0 Z" fill="white" fillOpacity="0.92" />
      <path d="M540,0 C650,90 770,215 1000,265" fill="none" stroke="white" strokeOpacity="0.45" strokeWidth="2" />
    </motion.svg>
  );
}

interface PageHeroProps {
  /** Lemon pill above the title, e.g. "Module 02". */
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  urdu?: string;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  /** Right side of the band, shown on a navy card: a key number, chart or ring. */
  aside?: React.ReactNode;
  /** Bottom of the band: usually a row of HeroStats. */
  children?: React.ReactNode;
  /** Cards that overlap the bottom edge of the band. */
  overlap?: React.ReactNode;
}

/** Glacier-blue header band that opens every page. */
export function PageHero({ eyebrow, title, urdu, description, actions, aside, children, overlap }: PageHeroProps) {
  return (
    <motion.div variants={fadeUp}>
      <div
        className={cx(
          'relative overflow-hidden rounded-3xl bg-glacier px-5 pt-6 text-ink sm:px-8 sm:pt-8',
          overlap ? 'pb-20 sm:pb-24' : 'pb-6 sm:pb-8'
        )}
      >
        <Swoosh />
        <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div className="min-w-0 max-w-2xl">
            {eyebrow && (
              <div className="mb-4 inline-flex rounded-full bg-accent px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink">
                {eyebrow}
              </div>
            )}
            <div className="flex flex-wrap items-end gap-x-4">
              <h1 className="font-display text-[44px] uppercase leading-[0.95] tracking-[0.005em] sm:text-[60px]">
                {title}
              </h1>
              {urdu && <Urdu className="text-2xl text-ink/60">{urdu}</Urdu>}
            </div>
            {description && (
              <p className="mt-3 line-clamp-2 max-w-xl text-[14px] font-medium leading-relaxed text-ink/80 sm:line-clamp-none sm:text-[15px]">
                {description}
              </p>
            )}
            {actions && <div className="mt-5 flex flex-wrap gap-2">{actions}</div>}
          </div>
          {aside && (
            <div className="min-w-0 rounded-2xl bg-ink p-4 text-white shadow-card sm:p-5">{aside}</div>
          )}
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
    <dl className="grid grid-cols-2 gap-y-4 border-t border-ink/15 pt-5 sm:flex sm:gap-0 sm:divide-x sm:divide-ink/15">
      {children}
    </dl>
  );
}

export function HeroStat({ label, value, sub }: { label: React.ReactNode; value: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <div className="min-w-0 sm:flex-1 sm:px-6 sm:first:pl-0">
      <dt className="text-[12px] font-medium text-ink/70">{label}</dt>
      <dd className="tabular mt-1 text-xl font-semibold tracking-[-0.02em]">{value}</dd>
      {sub && <dd className="mt-0.5 text-[12px] text-ink/60">{sub}</dd>}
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
