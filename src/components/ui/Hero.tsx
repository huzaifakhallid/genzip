import React from 'react';
import { Badge } from './Badge';
import { cx } from './cx';

interface HeroSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 'deep' adds a diagonal three-stop gradient. */
  tone?: 'default' | 'deep';
  size?: 'md' | 'lg';
}

/** The dark gradient panel used at the top of each page. */
export function HeroSurface({ tone = 'default', size = 'md', className, ...rest }: HeroSurfaceProps) {
  return (
    <div
      className={cx(
        'relative overflow-hidden rounded-3xl text-white',
        tone === 'deep'
          ? 'bg-gradient-to-br from-ink via-ink-soft to-primary'
          : 'bg-gradient-to-r from-ink to-primary',
        size === 'lg' ? 'p-7 shadow-xl sm:p-10' : 'p-6 shadow-lg',
        className
      )}
      {...rest}
    />
  );
}

interface PageHeroProps {
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Shown to the right of the title block (wraps below on small screens). */
  aside?: React.ReactNode;
  tone?: 'default' | 'deep';
  /** Content below the title block, e.g. a HeroStat grid or tabs. */
  children?: React.ReactNode;
}

/** Page header: eyebrow badge, title, description, optional aside and extra content. */
export function PageHero({ eyebrow, title, description, aside, tone, children }: PageHeroProps) {
  const heading = (
    <div>
      <Badge size="lg">{eyebrow}</Badge>
      <h2 className="mt-2 font-display text-2xl font-extrabold">{title}</h2>
      {description && <p className="mt-1 max-w-2xl text-sm text-primary-soft">{description}</p>}
    </div>
  );
  return (
    <HeroSurface tone={tone}>
      {aside ? (
        <div className="flex flex-wrap items-start justify-between gap-4">
          {heading}
          {aside}
        </div>
      ) : (
        heading
      )}
      {children}
    </HeroSurface>
  );
}

interface HeroStatProps {
  label: React.ReactNode;
  value: React.ReactNode;
  highlight?: boolean;
  size?: 'md' | 'lg';
}

/** Translucent metric tile for use inside a hero. */
export function HeroStat({ label, value, highlight = false, size = 'lg' }: HeroStatProps) {
  return (
    <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10">
      <div className="text-[11px] text-primary-soft">{label}</div>
      <div
        className={cx(
          'mt-0.5 font-display font-extrabold',
          size === 'lg' ? 'text-xl' : 'text-lg',
          highlight ? 'text-accent' : 'text-white'
        )}
      >
        {value}
      </div>
    </div>
  );
}

interface HeroAsideProps {
  label: React.ReactNode;
  value: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

/** The single highlighted figure on the right of a hero. */
export function HeroAside({ label, value, size = 'md' }: HeroAsideProps) {
  return (
    <div
      className={cx(
        'rounded-2xl bg-white/10 text-right ring-1 ring-white/15',
        size === 'lg' ? 'px-5 py-3' : 'px-4 py-2.5'
      )}
    >
      <div
        className={cx(
          'text-[11px] text-primary-soft',
          size === 'lg' && 'uppercase tracking-wider'
        )}
      >
        {label}
      </div>
      <div
        className={cx(
          'font-display font-extrabold text-accent',
          size === 'lg' ? 'text-3xl' : size === 'sm' ? 'text-sm' : 'text-xl'
        )}
      >
        {value}
      </div>
    </div>
  );
}
