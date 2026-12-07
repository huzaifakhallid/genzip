import React from 'react';
import { motion } from 'motion/react';
import type { LucideIcon } from 'lucide-react';
import { spring } from '../lib/motion';
import { Urdu, Wordmark, cx } from './ui';

export interface NavItem<T extends string> {
  id: T;
  label: string;
  /** Shorter label for the phone tab bar. */
  shortLabel?: string;
  urdu?: string;
  icon: LucideIcon;
  /** Hide from the phone tab bar (reached another way there). */
  desktopOnly?: boolean;
}

interface AppShellProps<T extends string> {
  /** Shown above the nav on desktop, e.g. "Youth app". */
  area: string;
  nav: NavItem<T>[];
  active: T;
  /** Name of the current page when it is not in the nav (e.g. Profile). */
  pageLabel?: string;
  onNavigate: (id: T) => void;
  onHome: () => void;
  /** Right side of the desktop top bar. */
  toolbar?: React.ReactNode;
  /** Right side of the phone top bar. */
  mobileToolbar?: React.ReactNode;
  /** Bottom of the desktop sidebar. */
  sidebarFooter?: React.ReactNode;
  children: React.ReactNode;
}

export function AppShell<T extends string>({
  area,
  nav,
  active,
  pageLabel,
  onNavigate,
  onHome,
  toolbar,
  mobileToolbar,
  sidebarFooter,
  children,
}: AppShellProps<T>) {
  const current = nav.find((n) => n.id === active);
  const mobileNav = nav.filter((n) => !n.desktopOnly);

  return (
    <div className="min-h-screen md:grid md:grid-cols-[256px_minmax(0,1fr)]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen flex-col bg-ink text-white md:flex">
        <button
          type="button"
          onClick={onHome}
          className="flex h-16 shrink-0 items-center px-5 text-left"
          title="Back to the demo start page"
        >
          <Wordmark inverse />
        </button>

        <nav aria-label={area} className="flex-1 overflow-y-auto px-3 py-2">
          <div className="px-3 pb-2 pt-1 text-[12px] font-medium text-on-navy/70">{area}</div>
          <ul className="space-y-0.5">
            {nav.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === active;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={cx(
                      'relative flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-150',
                      isActive ? 'font-medium text-white' : 'text-on-navy hover:bg-white/[0.06] hover:text-white'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="sidebar-active"
                        transition={spring.snappy}
                        className="absolute inset-0 rounded-lg bg-navy-raised"
                      >
                        <span className="absolute left-0 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-r-full bg-accent" />
                      </motion.span>
                    )}
                    <Icon className={cx('relative h-[18px] w-[18px] shrink-0', isActive && 'text-accent')} strokeWidth={1.75} />
                    <span className="relative flex-1 truncate text-left">{item.label}</span>
                    {item.urdu && <Urdu className="relative text-[13px] leading-none text-on-navy/60">{item.urdu}</Urdu>}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {sidebarFooter && <div className="shrink-0 border-t border-white/10 p-3">{sidebarFooter}</div>}
      </aside>

      <div className="min-w-0">
        {/* Desktop top bar */}
        <header className="sticky top-0 z-30 hidden h-16 items-center justify-between border-b border-line bg-paper px-8 md:flex">
          <div className="text-sm text-muted">
            {area}
            <span className="mx-2 text-line-strong">/</span>
            <span className="font-medium text-ink">{current?.label ?? pageLabel}</span>
          </div>
          <div className="flex items-center gap-1">{toolbar}</div>
        </header>

        {/* Phone top bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-paper px-4 md:hidden">
          <button type="button" onClick={onHome} aria-label="Back to the demo start page">
            <Wordmark />
          </button>
          <div className="flex items-center gap-1">{mobileToolbar}</div>
        </header>

        <main className="mx-auto w-full max-w-[1400px] px-4 pb-32 pt-6 sm:px-6 md:px-8 md:pb-16 md:pt-10">
          {children}
        </main>
      </div>

      {/* Phone tab bar */}
      <nav
        aria-label={area}
        className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface md:hidden"
      >
        <ul className="grid" style={{ gridTemplateColumns: `repeat(${mobileNav.length}, minmax(0, 1fr))` }}>
          {mobileNav.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === active;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cx(
                    'flex h-16 w-full flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors duration-150',
                    isActive ? 'text-ink' : 'text-faint'
                  )}
                >
                  <span className="relative flex h-7 w-12 items-center justify-center">
                    {isActive && (
                      <motion.span
                        layoutId="tabbar-active"
                        transition={spring.snappy}
                        className="absolute inset-0 rounded-full bg-accent-soft"
                      />
                    )}
                    <Icon className="relative h-5 w-5" strokeWidth={isActive ? 2 : 1.75} />
                  </span>
                  {item.shortLabel ?? item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
